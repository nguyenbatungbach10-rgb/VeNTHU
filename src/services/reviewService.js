// Writing and reporting reviews.
// Owner: Tung Bach
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore/lite';
import { db } from '../firebase';
import { MAX_COMMENT_LENGTH, MAX_HOURS_PER_WEEK, MAX_TAGS, MIN_COMMENT_LENGTH } from '../config';
import { GRADES, REPORT_REASONS, TAGS } from '../data/constants';

// Count characters the same way the security rules do (an emoji counts as 1).
export function charCount(text) {
  return Array.from(text || '').length;
}

export async function hasReviewedCourse(uid, courseId) {
  const snap = await getDoc(doc(db, 'reviewOwners', `${uid}_${courseId}`));
  return snap.exists();
}

const isScore = (n) => Number.isInteger(n) && n >= 1 && n <= 5;

// Returns a list of translation keys for every problem found (empty list = OK).
export function validateReview(form) {
  const errors = [];
  if (!form.courseId) errors.push('write.errCourse');
  if (!form.professorId) errors.push('write.errProfessor');
  if (!form.semester) errors.push('write.errSemester');
  if (![form.overall, form.difficulty, form.clarity, form.fairness].every(isScore)) errors.push('write.errRatings');
  const hours = Number(form.hoursPerWeek);
  if (form.hoursPerWeek === '' || !Number.isInteger(hours) || hours < 0 || hours > MAX_HOURS_PER_WEEK) errors.push('write.errHours');
  if (typeof form.wouldTakeAgain !== 'boolean') errors.push('write.errTakeAgain');
  if (!GRADES.includes(form.grade)) errors.push('write.errGrade');
  if (form.tags.length > MAX_TAGS || form.tags.some((tag) => !TAGS[tag])) errors.push('write.errTags');
  const length = charCount(form.comment.trim());
  if (length < MIN_COMMENT_LENGTH) errors.push('write.errCommentShort');
  if (length > MAX_COMMENT_LENGTH) errors.push('write.errCommentLong');
  if (!form.agreed) errors.push('write.errAgree');
  return errors;
}

// A friendly first filter. Moderators still read every review before it is published.
const PRIVATE_INFO_PATTERNS = [
  /[^\s@]+@[^\s@]+\.[a-z]{2,}/i, // email address
  /(\+886[\s-]?|\b0)9\d{2}[\s-]?\d{3}[\s-]?\d{3}\b/, // Taiwan mobile number, e.g. 0912-345-678
  /\b\d{9,10}\b/, // student ID (9 digits) or other long ID number
  /\b(line|ig|instagram|facebook|fb)\s*(id)?\s*[:：]/i, // "LINE ID: ...", "IG: ..."
];

// Words that usually mean the comment attacks a person instead of describing the teaching.
// (Plural forms like "idiots" are matched automatically.)
const INSULT_WORDS = [
  // English
  'idiot', 'stupid', 'moron', 'dumb', 'retard', 'retarded', 'trash', 'garbage', 'useless', 'incompetent',
  'fuck', 'fucking', 'shit', 'bitch', 'bastard', 'asshole', 'loser', 'clown',
  // Vietnamese
  'ngu', 'đần', 'óc chó', 'mất dạy', 'khốn nạn', 'vô học', 'súc vật', 'rác rưởi', 'vcl', 'vl', 'đm', 'dm', 'đmm', 'clm',
];
// Chinese has no spaces, so these are matched anywhere in the text.
const INSULT_WORDS_ZH = ['白痴', '白癡', '智障', '廢物', '垃圾', '腦殘', '去死', '靠北', '幹你'];

export function findContentProblems(text) {
  const privateInfo = PRIVATE_INFO_PATTERNS.some((pattern) => pattern.test(text));
  // Turn punctuation into spaces and pad, so we only match whole words ("ngu" but not "Nguyễn").
  const padded = ` ${text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ')} `;
  const insults = [
    ...INSULT_WORDS.filter((word) => padded.includes(` ${word} `) || padded.includes(` ${word}s `)),
    ...INSULT_WORDS_ZH.filter((word) => text.includes(word)),
  ];
  return { privateInfo, insults };
}

// Saves the review (status "pending") and the private owner record in ONE batch,
// so the security rules can check both together. See firestore.rules -> validNewReview.
export async function submitReview(uid, form) {
  const reviewRef = doc(collection(db, 'reviews'));
  const ownerRef = doc(db, 'reviewOwners', `${uid}_${form.courseId}`);
  const batch = writeBatch(db);
  batch.set(reviewRef, {
    courseId: form.courseId,
    professorId: form.professorId,
    semester: form.semester,
    overall: form.overall,
    difficulty: form.difficulty,
    clarity: form.clarity,
    fairness: form.fairness,
    hoursPerWeek: Math.round(Number(form.hoursPerWeek)),
    wouldTakeAgain: form.wouldTakeAgain,
    grade: form.grade,
    tags: form.tags.slice(0, MAX_TAGS),
    comment: form.comment.trim(),
    status: 'pending',
    createdAt: serverTimestamp(),
  });
  batch.set(ownerRef, {
    uid,
    courseId: form.courseId,
    reviewId: reviewRef.id,
    createdAt: serverTimestamp(),
  });
  await batch.commit();
  return reviewRef.id;
}

// Returns 'sent', or 'already' if this student has reported this review before.
export async function reportReview(uid, reviewId, reason, details) {
  if (!REPORT_REASONS.includes(reason)) throw new Error('Unknown report reason');
  try {
    await setDoc(doc(db, 'reports', `${reviewId}_${uid}`), {
      reviewId,
      reason,
      details: details.trim().slice(0, 500),
      reporterId: uid,
      status: 'open',
      createdAt: serverTimestamp(),
    });
    return 'sent';
  } catch (error) {
    // The report document already exists -> the rules refuse to overwrite it.
    if (error?.code === 'permission-denied') return 'already';
    throw error;
  }
}

// ---------- the student's own reviews ("My account" page) ----------

// Returns [{ owner, review }] newest first. `review` is null if it could not be loaded.
// Only the author can read their reviewOwners records and their non-approved reviews (firestore.rules).
export async function getMyReviews(uid) {
  const snap = await getDocs(query(collection(db, 'reviewOwners'), where('uid', '==', uid)));
  const owners = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  const items = await Promise.all(
    owners.map(async (owner) => {
      try {
        const reviewSnap = await getDoc(doc(db, 'reviews', owner.reviewId));
        return { owner, review: reviewSnap.exists() ? { id: reviewSnap.id, ...reviewSnap.data() } : null };
      } catch {
        return { owner, review: null };
      }
    }),
  );
  const time = (item) => item.owner.createdAt?.toMillis?.() || 0;
  return items.sort((a, b) => time(b) - time(a));
}

// Deletes a pending, rejected or removed review and its owner record together,
// so the student can write a new review of the same course.
export async function deleteMyReview(uid, review) {
  const batch = writeBatch(db);
  batch.delete(doc(db, 'reviews', review.id));
  batch.delete(doc(db, 'reviewOwners', `${uid}_${review.courseId}`));
  await batch.commit();
}

// An owner record whose review no longer exists (e.g. deleted by a moderator).
export function deleteMyOwnerRecord(ownerId) {
  return deleteDoc(doc(db, 'reviewOwners', ownerId));
}

// Approved reviews count in the averages, so only a moderator can remove them.
// The author asks, and the review shows up in the moderators' "Removal requests" list.
export function requestReviewRemoval(reviewId) {
  return updateDoc(doc(db, 'reviews', reviewId), { removalRequested: true });
}

// Used when an account is deleted: removes every review that is not published (pending, rejected,
// removed) with its owner record. Published reviews stay on the site, anonymous as always: once the
// sign-in account is gone, nothing links them to an email address any more.
// Returns how many reviews stay published.
export async function deleteMyUnpublishedReviews(uid) {
  const items = await getMyReviews(uid);
  let published = 0;
  for (const { owner, review } of items) {
    if (review?.status === 'approved') published += 1;
    else if (review) await deleteMyReview(uid, review);
    else await deleteMyOwnerRecord(owner.id).catch(() => {});
  }
  return published;
}
