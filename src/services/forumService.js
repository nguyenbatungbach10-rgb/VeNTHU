// The course-advice forum: questions ("threads") and their replies, reports and moderation.
// Firestore layout:  forumThreads/{threadId}            the question
//                    forumThreads/{threadId}/replies/{id} the answers
//                    forumReports/{threadId}_{target}_{uid} reports (target = 'thread' or a reply id)
// Owner: Tung Bach
import {
  collection,
  collectionGroup,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore/lite';
import { db } from '../firebase';
import {
  FORUM_BODY_MAX,
  FORUM_BODY_MIN,
  FORUM_MAX_COURSES,
  FORUM_PAGE_SIZE,
  FORUM_POST_GAP_SECONDS,
  FORUM_REPLY_MAX,
  FORUM_REPLY_MIN,
  FORUM_TITLE_MAX,
  FORUM_TITLE_MIN,
  NICKNAME_MAX,
  NICKNAME_MIN,
} from '../config';
import { REPORT_REASONS } from '../data/constants';
import { toDate, toMillis } from './catalogService';
import { charCount } from './reviewService';

function withId(snap) {
  return { id: snap.id, ...snap.data() };
}

// New questions and answers are "pending" until a moderator approves ("visible") or rejects ("hidden") them.

// ---------- reading (public) ----------

// Most recent activity first. Needs the index in firestore.indexes.json (status + lastReplyAt).
export async function getThreads(max = FORUM_PAGE_SIZE) {
  const q = query(
    collection(db, 'forumThreads'),
    where('status', '==', 'visible'),
    orderBy('lastReplyAt', 'desc'),
    limit(max),
  );
  const snap = await getDocs(q);
  return snap.docs.map(withId);
}

// Questions linked to one course (shown on the course page).
export async function getThreadsForCourse(courseId) {
  const q = query(
    collection(db, 'forumThreads'),
    where('courseIds', 'array-contains', courseId),
    where('status', '==', 'visible'),
  );
  const snap = await getDocs(q);
  return snap.docs.map(withId).sort((a, b) => toMillis(b.lastReplyAt) - toMillis(a.lastReplyAt));
}

// Returns null if the question does not exist, or if it isn't visible and this account is neither
// its author nor an admin (the rules refuse to send it).
export async function getThread(threadId) {
  try {
    const snap = await getDoc(doc(db, 'forumThreads', threadId));
    return snap.exists() ? withId(snap) : null;
  } catch (error) {
    if (error?.code === 'permission-denied') return null;
    throw error;
  }
}

// Visitors get visible replies, and a signed-in author (uid) also gets their own pending ones.
// Admins get every reply, whatever its status (marked on the page).
export async function getReplies(threadId, { uid = '', includeHidden = false } = {}) {
  const replies = collection(db, 'forumThreads', threadId, 'replies');
  const queries = includeHidden ? [query(replies)] : [query(replies, where('status', '==', 'visible'))];
  if (uid && !includeHidden) {
    queries.push(query(replies, where('authorId', '==', uid), where('status', '==', 'pending')));
  }
  const snaps = await Promise.all(queries.map((q) => getDocs(q)));
  return snaps.flatMap((snap) => snap.docs.map(withId)).sort((a, b) => toMillis(a.createdAt) - toMillis(b.createdAt));
}

// ---------- pending posts ----------

// Returns [{ key, threadId, target, post, thread }], oldest first. target = 'thread' or the reply id.
// Answers are found across every question, which needs the "replies" indexes in firestore.indexes.json.
async function findPendingPosts(...filters) {
  const pending = where('status', '==', 'pending');
  const [threadSnap, replySnap] = await Promise.all([
    getDocs(query(collection(db, 'forumThreads'), ...filters, pending)),
    getDocs(query(collectionGroup(db, 'replies'), ...filters, pending)),
  ]);
  const questions = threadSnap.docs.map(withId).map((thread) => ({
    key: thread.id, threadId: thread.id, target: 'thread', post: thread, thread,
  }));
  const answers = await Promise.all(
    replySnap.docs.map(async (snap) => {
      const threadId = snap.ref.parent.parent.id;
      return { key: `${threadId}_${snap.id}`, threadId, target: snap.id, post: withId(snap), thread: await getThread(threadId) };
    }),
  );
  return [...questions, ...answers].sort((a, b) => toMillis(a.post.createdAt) - toMillis(b.post.createdAt));
}

// The moderators' queue (admins only).
export function getPendingPosts() {
  return findPendingPosts();
}

export function getMyPendingPosts(uid) {
  return findPendingPosts(where('authorId', '==', uid));
}

// ---------- nickname ----------
// Forum posts show a nickname, never the email. We remember it in this browser, per account
// (so two people sharing a laptop don't end up with the same nickname).

const nicknameKey = (uid) => `venthu.nickname.${uid || 'guest'}`;
const ANIMALS = ['Owl', 'Otter', 'Crane', 'Koi', 'Panda', 'Fox', 'Heron', 'Lynx', 'Sparrow', 'Turtle', 'Dolphin', 'Robin'];

export function savedNickname(uid) {
  try {
    const saved = window.localStorage.getItem(nicknameKey(uid));
    if (saved) return saved;
  } catch {
    // storage blocked: fall through to a random nickname
  }
  const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  const nickname = `${animal} ${Math.floor(1000 + Math.random() * 9000)}`;
  if (uid) rememberNickname(uid, nickname);
  return nickname;
}

export function rememberNickname(uid, nickname) {
  try {
    window.localStorage.setItem(nicknameKey(uid), nickname.trim());
  } catch {
    // ignore
  }
}

// ---------- writing ----------

function checkNickname(nickname, errors) {
  const n = charCount(nickname.trim());
  if (n < NICKNAME_MIN || n > NICKNAME_MAX || nickname.includes('@')) errors.push('forum.errNickname');
}

// Returns a list of translation keys (empty = OK). Same limits as firestore.rules.
export function validateThread(form) {
  const errors = [];
  const title = charCount(form.title.trim());
  const body = charCount(form.body.trim());
  if (title < FORUM_TITLE_MIN || title > FORUM_TITLE_MAX) errors.push('forum.errTitle');
  if (body < FORUM_BODY_MIN || body > FORUM_BODY_MAX) errors.push('forum.errBody');
  if (form.courseIds.length > FORUM_MAX_COURSES) errors.push('forum.errCourses');
  checkNickname(form.nickname, errors);
  if (!form.agreed) errors.push('forum.errAgree');
  return errors;
}

export function validateReply(form) {
  const errors = [];
  const body = charCount(form.body.trim());
  if (body < FORUM_REPLY_MIN || body > FORUM_REPLY_MAX) errors.push('forum.errReply');
  checkNickname(form.nickname, errors);
  return errors;
}

// ---------- spam limit ----------
// Each account can post once every FORUM_POST_GAP_SECONDS. Every new question or answer also
// stamps postLimits/{uid} in the same batch, and firestore.rules refuses the stamp (and so the
// whole post) if the previous one is too recent.

async function postedRecently(uid) {
  try {
    const snap = await getDoc(doc(db, 'postLimits', uid));
    const last = toMillis(snap.data()?.lastPostAt);
    // A few extra seconds in case this computer's clock differs from Google's.
    return Date.now() - last < (FORUM_POST_GAP_SECONDS + 5) * 1000;
  } catch {
    return false;
  }
}

async function commitWithPostLimit(uid, batch) {
  batch.set(doc(db, 'postLimits', uid), { lastPostAt: serverTimestamp() });
  try {
    await batch.commit();
  } catch (error) {
    if (error?.code === 'permission-denied' && (await postedRecently(uid))) {
      const tooFast = new Error('venthu/too-fast');
      tooFast.code = 'venthu/too-fast';
      throw tooFast;
    }
    throw error;
  }
}

export async function createThread(uid, form) {
  const ref = doc(collection(db, 'forumThreads'));
  const batch = writeBatch(db);
  batch.set(ref, {
    title: form.title.trim(),
    body: form.body.trim(),
    departmentId: form.departmentId || '',
    courseIds: form.courseIds.slice(0, FORUM_MAX_COURSES),
    authorId: uid,
    authorName: form.nickname.trim(),
    status: 'pending',
    createdAt: serverTimestamp(),
    lastReplyAt: serverTimestamp(),
    replyCount: 0,
    lastReplyId: '',
    acceptedReplyId: '',
  });
  await commitWithPostLimit(uid, batch);
  rememberNickname(uid, form.nickname);
  return ref.id;
}

// The question's counter doesn't change yet: that happens when a moderator approves the answer.
export async function createReply(uid, threadId, form) {
  const replyRef = doc(collection(db, 'forumThreads', threadId, 'replies'));
  const batch = writeBatch(db);
  batch.set(replyRef, {
    body: form.body.trim(),
    authorId: uid,
    authorName: form.nickname.trim(),
    status: 'pending',
    createdAt: serverTimestamp(),
  });
  await commitWithPostLimit(uid, batch);
  rememberNickname(uid, form.nickname);
  return replyRef.id;
}

// Only the person who asked can do this (checked in firestore.rules). Pass '' to unmark.
export function markBestAnswer(threadId, replyId) {
  return updateDoc(doc(db, 'forumThreads', threadId), { acceptedReplyId: replyId });
}

// Authors "delete" by setting status to 'deleted' (the post disappears for everyone except moderators).
export function deleteOwnThread(threadId) {
  return updateDoc(doc(db, 'forumThreads', threadId), { status: 'deleted' });
}

export function deleteOwnReply(threadId, replyId) {
  return updateDoc(doc(db, 'forumThreads', threadId, 'replies', replyId), { status: 'deleted' });
}

// ---------- reports ----------

// target = 'thread' for the question itself, or the reply id. Returns 'sent' or 'already'.
export async function reportForumPost(uid, threadId, target, reason, details) {
  if (!REPORT_REASONS.includes(reason)) throw new Error('Unknown report reason');
  try {
    await setDoc(doc(db, 'forumReports', `${threadId}_${target}_${uid}`), {
      threadId,
      target,
      reason,
      details: details.trim().slice(0, 500),
      reporterId: uid,
      status: 'open',
      createdAt: serverTimestamp(),
    });
    return 'sent';
  } catch (error) {
    if (error?.code === 'permission-denied') return 'already';
    throw error;
  }
}

// ---------- moderation (admins only) ----------

// status: 'visible' (approve or unhide) | 'hidden' (reject or hide)
// The newest status is read first, so a post its author has just deleted never comes back.
export function setThreadStatus(threadId, status) {
  const threadRef = doc(db, 'forumThreads', threadId);
  return runTransaction(db, async (transaction) => {
    const thread = await transaction.get(threadRef);
    if (thread.data()?.status === 'deleted') return;
    transaction.update(threadRef, { status, moderatedAt: serverTimestamp() });
  });
}

// The first time an answer becomes visible, the question's counter goes up in the same transaction.
// So each answer counts once, even if two moderators approve it together.
// neverShown marks a rejected answer: if a moderator unhides it later, it still has to be counted.
export function setReplyStatus(threadId, replyId, status) {
  const threadRef = doc(db, 'forumThreads', threadId);
  const replyRef = doc(db, 'forumThreads', threadId, 'replies', replyId);
  return runTransaction(db, async (transaction) => {
    const reply = (await transaction.get(replyRef)).data();
    if (!reply || reply.status === 'deleted') return;
    const notCounted = reply.status === 'pending' || reply.neverShown === true;
    transaction.update(replyRef, {
      status,
      neverShown: notCounted && status !== 'visible',
      moderatedAt: serverTimestamp(),
    });
    if (notCounted && status === 'visible') {
      transaction.update(threadRef, {
        replyCount: increment(1),
        lastReplyAt: serverTimestamp(),
        lastReplyId: replyId,
      });
    }
  });
}

// Groups open reports by post: [{ key, threadId, target, thread, reply, reports }]
export async function getOpenForumReports() {
  const snap = await getDocs(query(collection(db, 'forumReports'), where('status', '==', 'open')));
  const reports = snap.docs.map(withId);
  const groups = {};
  reports.forEach((r) => {
    const key = `${r.threadId}_${r.target}`;
    if (!groups[key]) groups[key] = { key, threadId: r.threadId, target: r.target, reports: [] };
    groups[key].reports.push(r);
  });
  const list = Object.values(groups);
  await Promise.all(
    list.map(async (group) => {
      const threadSnap = await getDoc(doc(db, 'forumThreads', group.threadId));
      group.thread = threadSnap.exists() ? withId(threadSnap) : null;
      if (group.target !== 'thread') {
        const replySnap = await getDoc(doc(db, 'forumThreads', group.threadId, 'replies', group.target));
        group.reply = replySnap.exists() ? withId(replySnap) : null;
      }
    }),
  );
  return list.sort((a, b) => b.reports.length - a.reports.length);
}

// action: 'kept' or 'hidden'
export async function resolveForumReports(reports, action) {
  const batch = writeBatch(db);
  reports.forEach((r) => {
    batch.update(doc(db, 'forumReports', r.id), { status: 'resolved', action, resolvedAt: serverTimestamp() });
  });
  await batch.commit();
}

export function banUser(uid, reason) {
  return setDoc(doc(db, 'banned', uid), { reason, createdAt: serverTimestamp() });
}

// ---------- display helper ----------

// "3 hours ago" / "3 小時前"
export function timeAgo(value, lang = 'en') {
  const date = toDate(value);
  if (!date) return '';
  const seconds = Math.round((date.getTime() - Date.now()) / 1000);
  const units = [
    ['year', 365 * 24 * 3600],
    ['month', 30 * 24 * 3600],
    ['week', 7 * 24 * 3600],
    ['day', 24 * 3600],
    ['hour', 3600],
    ['minute', 60],
  ];
  const format = new Intl.RelativeTimeFormat(lang === 'zh' ? 'zh-TW' : 'en', { numeric: 'auto' });
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return format.format(Math.round(seconds / size), unit);
  }
  return format.format(0, 'minute');
}
