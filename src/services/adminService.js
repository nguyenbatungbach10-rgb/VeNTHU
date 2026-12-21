// Moderator tools: approve/reject reviews, handle reports, ban accounts, load demo data, import the catalog.
// Every function here only works for accounts listed in the "admins" collection (firestore.rules).
// Owner: Tung Bach
import {
  Timestamp,
  collection,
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
import { DEPARTMENTS, COURSE_LANGUAGES, SKILLS } from '../data/constants';
import { SAMPLE_COURSES, SAMPLE_PROFESSORS, SAMPLE_REVIEWS, SAMPLE_THREADS } from '../data/sampleData';
import { EXAMPLE_REVIEWS } from '../data/exampleReviews';
import { clearCatalogCache, getFullCatalogLists, toMillis } from './catalogService';
import { computeStats } from './stats';

function withId(snap) {
  return { id: snap.id, ...snap.data() };
}

// ---------- reviews ----------

// status: 'pending' | 'approved' | 'rejected' | 'removed', or 'removalRequested' for approved reviews
// whose author asked to take them down. Oldest first, so the queue is fair.
export async function getReviewsByStatus(status) {
  const q = status === 'removalRequested'
    ? query(collection(db, 'reviews'), where('status', '==', 'approved'), where('removalRequested', '==', true))
    : query(collection(db, 'reviews'), where('status', '==', status));
  const snap = await getDocs(q);
  return snap.docs.map(withId).sort((a, b) => toMillis(a.createdAt) - toMillis(b.createdAt));
}

async function approvedReviews(courseId) {
  const snap = await getDocs(
    query(collection(db, 'reviews'), where('courseId', '==', courseId), where('status', '==', 'approved')),
  );
  return snap.docs.map(withId);
}

export async function recomputeCourse(courseId) {
  const list = await approvedReviews(courseId);
  await updateDoc(doc(db, 'courses', courseId), { stats: computeStats(list) });
}

// Averages only count approved reviews, so recompute whenever a review enters or leaves "approved".
export async function setReviewStatus(review, status, note = '') {
  await updateDoc(doc(db, 'reviews', review.id), {
    status,
    moderatorNote: note,
    moderatedAt: serverTimestamp(),
  });
  if (status === 'approved' || review.status === 'approved') {
    await recomputeCourse(review.courseId);
    await publishCatalogSummary();
  }
}

export async function recomputeAllStats() {
  const { courses } = await getFullCatalogLists();
  // One at a time keeps it simple and stays far below Firestore's write limits.
  for (const c of courses) await recomputeCourse(c.id);
  await publishCatalogSummary();
}

// ---------- catalog summary ----------
// Visitors read this ONE document instead of every professor and course (saves thousands of reads).
// A Firestore document can hold up to 1 MiB, which fits roughly 2,000 courses + professors.
// Call it after anything that changes professors, courses or their averages.
const SUMMARY_PROFESSOR_FIELDS = ['name', 'nameZh', 'title', 'departmentId', 'isDemo'];
const SUMMARY_COURSE_FIELDS = [
  'code', 'name', 'nameZh', 'departmentId', 'credits', 'language', 'level',
  'professorIds', 'skills', 'stats', 'isDemo',
];

function pickFields(item, fields) {
  const out = { id: item.id };
  fields.forEach((field) => {
    if (item[field] !== undefined) out[field] = item[field];
  });
  return out;
}

export async function publishCatalogSummary() {
  const { professors, courses } = await getFullCatalogLists();
  await setDoc(doc(db, 'meta', 'catalog'), {
    professors: professors.map((p) => pickFields(p, SUMMARY_PROFESSOR_FIELDS)),
    courses: courses.map((c) => pickFields(c, SUMMARY_COURSE_FIELDS)),
    updatedAt: serverTimestamp(),
  });
  clearCatalogCache();
}

// ---------- reports ----------

// Groups open reports by review: [{ reviewId, review, reports: [...] }]
export async function getOpenReports() {
  const snap = await getDocs(query(collection(db, 'reports'), where('status', '==', 'open')));
  const reports = snap.docs.map(withId);
  const reviewIds = [...new Set(reports.map((r) => r.reviewId))];
  const reviews = await Promise.all(
    reviewIds.map(async (id) => {
      const reviewSnap = await getDoc(doc(db, 'reviews', id));
      return reviewSnap.exists() ? withId(reviewSnap) : null;
    }),
  );
  return reviewIds
    .map((id, i) => ({ reviewId: id, review: reviews[i], reports: reports.filter((r) => r.reviewId === id) }))
    .sort((a, b) => b.reports.length - a.reports.length);
}

// action: 'kept' (the review is fine) or 'removed'
export async function resolveReports(reports, action) {
  const batch = writeBatch(db);
  reports.forEach((report) => {
    batch.update(doc(db, 'reports', report.id), { status: 'resolved', action, resolvedAt: serverTimestamp() });
  });
  await batch.commit();
}

// Stops the author of a review from posting again. Returns false for demo reviews (they have no author).
export async function banReviewAuthor(reviewId, reason) {
  const snap = await getDocs(query(collection(db, 'reviewOwners'), where('reviewId', '==', reviewId)));
  if (snap.empty) return false;
  const { uid } = snap.docs[0].data();
  await setDoc(doc(db, 'banned', uid), { reason, reviewId, createdAt: serverTimestamp() });
  return true;
}

// ---------- demo data ----------

export async function loadDemoData() {
  const batch = writeBatch(db);
  const reviews = SAMPLE_REVIEWS.map((r) => ({ ...r, status: 'approved', isDemo: true }));

  SAMPLE_PROFESSORS.forEach(({ id, ...professor }) => {
    batch.set(doc(db, 'professors', id), { ...professor, isDemo: true });
  });

  SAMPLE_COURSES.forEach(({ id, ...course }) => {
    const mine = reviews.filter((r) => r.courseId === id);
    batch.set(doc(db, 'courses', id), {
      ...course,
      isDemo: true,
      stats: computeStats(mine),
    });
  });

  reviews.forEach(({ id, createdAt, ...review }) => {
    batch.set(doc(db, 'reviews', id), { ...review, createdAt: Timestamp.fromDate(new Date(createdAt)) });
  });

  // Forum questions and their replies (replies live in a sub-collection under each question).
  SAMPLE_THREADS.forEach(({ id, createdAt, replies, acceptedReply, ...thread }) => {
    const created = Timestamp.fromDate(new Date(createdAt));
    const lastReply = replies.length ? replies[replies.length - 1] : null;
    batch.set(doc(db, 'forumThreads', id), {
      ...thread,
      status: 'visible',
      createdAt: created,
      lastReplyAt: lastReply ? Timestamp.fromDate(new Date(lastReply.createdAt)) : created,
      replyCount: replies.length,
      lastReplyId: lastReply ? lastReply.id : '',
      acceptedReplyId: acceptedReply || '',
      isDemo: true,
    });
    replies.forEach(({ id: replyId, createdAt: replyCreated, ...reply }) => {
      batch.set(doc(db, 'forumThreads', id, 'replies', replyId), {
        ...reply,
        status: 'visible',
        createdAt: Timestamp.fromDate(new Date(replyCreated)),
        isDemo: true,
      });
    });
  });

  await batch.commit();
  await publishCatalogSummary();
  return {
    professors: SAMPLE_PROFESSORS.length,
    courses: SAMPLE_COURSES.length,
    reviews: reviews.length,
    threads: SAMPLE_THREADS.length,
  };
}

// Adds the team's example reviews (data/exampleReviews.js) to REAL courses, labelled "Example".
// rated = false: text only, never counted in the averages.
// rated = true (for a presentation): with ratings, counted in the averages (countInStats). One line
// at the top of every page then says that the reviews include examples (meta/presentation).
// Run it again with rated = false, or "Remove demo data", to restore the real averages.
// Courses missing from the catalog are skipped. Running it again overwrites the same examples.
export async function loadExampleReviews({ rated = false } = {}) {
  const courseIds = [...new Set(EXAMPLE_REVIEWS.map((r) => r.courseId))];
  const snaps = await Promise.all(courseIds.map((id) => getDoc(doc(db, 'courses', id))));
  const existing = new Set(snaps.filter((s) => s.exists()).map((s) => s.id));
  const examples = EXAMPLE_REVIEWS.filter((r) => existing.has(r.courseId));

  if (examples.length > 0) {
    const batch = writeBatch(db);
    examples.forEach(({ id, createdAt, courseId, comment, overall, difficulty, clarity, hoursPerWeek, wouldTakeAgain }) => {
      const review = {
        courseId,
        professorId: '',
        comment,
        tags: [],
        status: 'approved',
        isDemo: true,
        isExample: true,
        createdAt: Timestamp.fromDate(new Date(createdAt)),
      };
      const ratings = { overall, difficulty, clarity, hoursPerWeek, wouldTakeAgain, grade: '', countInStats: true };
      batch.set(doc(db, 'reviews', id), rated ? { ...review, ...ratings } : review);
    });
    await batch.commit();
    // Switching between "text only" and "with ratings" changes these courses' averages.
    for (const id of existing) await recomputeCourse(id);
  }
  await setExamplesBanner(rated && examples.length > 0);
  await publishCatalogSummary();
  return { n: examples.length, courses: existing.size, skipped: courseIds.length - existing.size };
}

// Turns the line at the top of every page ("Demo: ... include examples") on or off.
async function setExamplesBanner(on) {
  await setDoc(doc(db, 'meta', 'presentation'), { examplesCounted: on, updatedAt: serverTimestamp() });
}

// Deletes everything marked isDemo: true (real reviews and real forum posts are kept).
export async function removeDemoData() {
  let removed = 0;
  // Replies of demo questions first (a sub-collection is not deleted together with its parent).
  const demoThreads = await getDocs(query(collection(db, 'forumThreads'), where('isDemo', '==', true)));
  for (const thread of demoThreads.docs) {
    const replies = await getDocs(collection(db, 'forumThreads', thread.id, 'replies'));
    const batch = writeBatch(db);
    replies.docs.forEach((d) => batch.delete(d.ref));
    if (!replies.empty) await batch.commit();
    removed += replies.size;
  }
  const exampleCourseIds = new Set();
  for (const name of ['reviews', 'professors', 'courses', 'forumThreads']) {
    const snap = await getDocs(query(collection(db, name), where('isDemo', '==', true)));
    if (name === 'reviews') {
      snap.docs.forEach((d) => d.data().countInStats && exampleCourseIds.add(d.data().courseId));
    }
    const batch = writeBatch(db);
    snap.docs.forEach((d) => batch.delete(d.ref));
    if (!snap.empty) await batch.commit();
    removed += snap.size;
  }
  // Real courses that counted example reviews get their real averages back.
  for (const id of exampleCourseIds) {
    if ((await getDoc(doc(db, 'courses', id))).exists()) await recomputeCourse(id);
  }
  await setExamplesBanner(false);
  await publishCatalogSummary();
  return removed;
}

// ---------- catalog import ----------

const ID_PATTERN = /^[a-z0-9-]{2,60}$/;
const DEPARTMENT_IDS = DEPARTMENTS.map((d) => d.id);

function checkProfessor(p, i) {
  if (!ID_PATTERN.test(p.id || '')) return `professors[${i}]: "id" must be lowercase letters, numbers and dashes`;
  if (!p.name) return `professors[${i}]: "name" is required`;
  if (!DEPARTMENT_IDS.includes(p.departmentId)) return `professors[${i}]: unknown departmentId "${p.departmentId}"`;
  return null;
}

function checkCourse(c, i) {
  if (!ID_PATTERN.test(c.id || '')) return `courses[${i}]: "id" must be lowercase letters, numbers and dashes`;
  if (!c.code || !c.name) return `courses[${i}]: "code" and "name" are required`;
  if (!DEPARTMENT_IDS.includes(c.departmentId)) return `courses[${i}]: unknown departmentId "${c.departmentId}"`;
  if (!Array.isArray(c.professorIds)) return `courses[${i}]: "professorIds" must be a list`;
  if (c.language && !COURSE_LANGUAGES[c.language]) return `courses[${i}]: language must be en, zh or mixed`;
  if ((c.skills || []).some((s) => !SKILLS[s])) return `courses[${i}]: unknown skill in "skills"`;
  return null;
}

// Paste JSON like { "professors": [...], "courses": [...] }. Existing documents are updated, not replaced,
// so their stats are kept. Throws an Error with a readable message if something is wrong.
export async function importCatalog(jsonText) {
  let data;
  try {
    data = JSON.parse(jsonText);
  } catch {
    throw new Error('This is not valid JSON. Tip: paste it into jsonlint.com to find the mistake.');
  }
  const professors = data.professors || [];
  const courses = data.courses || [];
  const problem = professors.map(checkProfessor).find(Boolean) || courses.map(checkCourse).find(Boolean);
  if (problem) throw new Error(problem);

  const writes = [
    ...professors.map(({ id, ...p }) => [doc(db, 'professors', id), { title: '', nameZh: '', ...p }]),
    ...courses.map(({ id, ...c }) => [
      doc(db, 'courses', id),
      { nameZh: '', credits: 3, language: 'zh', level: 1000, description: '', prerequisites: [], skills: [], ...c },
    ]),
  ];
  // A batch can hold 500 writes.
  for (let start = 0; start < writes.length; start += 450) {
    const batch = writeBatch(db);
    writes.slice(start, start + 450).forEach(([ref, value]) => batch.set(ref, value, { merge: true }));
    await batch.commit();
  }
  await publishCatalogSummary();
  return { professors: professors.length, courses: courses.length };
}
