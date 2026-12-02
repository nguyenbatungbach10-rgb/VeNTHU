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

// The latest questions about one department (home page, for students who gave their department).
// Needs the index in firestore.indexes.json (departmentId + status + lastReplyAt).
export async function getThreadsForDepartment(departmentId, max = 3) {
  const q = query(
    collection(db, 'forumThreads'),
    where('departmentId', '==', departmentId),
    where('status', '==', 'visible'),
    orderBy('lastReplyAt', 'desc'),
    limit(max),
  );
  const snap = await getDocs(q);
  return snap.docs.map(withId);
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

// Every question and answer this account wrote that wasn't deleted, newest first (Account page).
// Returns [{ key, threadId, target, post, thread }] like findPendingPosts. thread is null when the
// question can no longer be opened (a moderator hid someone else's question).
// One query per status, so the existing "replies" index (authorId + status) is enough.
const MY_POST_STATUSES = ['pending', 'visible', 'hidden'];
const MY_POSTS_PER_STATUS = 50;

export async function getMyPosts(uid) {
  const mine = (ref, status) =>
    getDocs(query(ref, where('authorId', '==', uid), where('status', '==', status), limit(MY_POSTS_PER_STATUS)));
  const [threadSnaps, replySnaps] = await Promise.all([
    Promise.all(MY_POST_STATUSES.map((status) => mine(collection(db, 'forumThreads'), status))),
    Promise.all(MY_POST_STATUSES.map((status) => mine(collectionGroup(db, 'replies'), status))),
  ]);
  const threads = new Map();
  const questions = threadSnaps.flatMap((snap) => snap.docs.map(withId)).map((thread) => {
    threads.set(thread.id, thread);
    return { key: thread.id, threadId: thread.id, target: 'thread', post: thread, thread };
  });
  const replyDocs = replySnaps.flatMap((snap) => snap.docs);
  const missing = [...new Set(replyDocs.map((snap) => snap.ref.parent.parent.id))].filter((id) => !threads.has(id));
  const found = await Promise.all(missing.map((id) => getThread(id).catch(() => null)));
  missing.forEach((id, i) => threads.set(id, found[i]));
  const answers = replyDocs.map((snap) => {
    const threadId = snap.ref.parent.parent.id;
    return { key: `${threadId}_${snap.id}`, threadId, target: snap.id, post: withId(snap), thread: threads.get(threadId) };
  });
  return [...questions, ...answers].sort((a, b) => toMillis(b.post.createdAt) - toMillis(a.post.createdAt));
}

// ---------- nickname ----------
// Forum posts show a nickname, never the email. We remember it in this browser, per account
// (so two people sharing a laptop don't end up with the same nickname).

const nicknameKey = (uid) => `venthu.nickname.${uid || 'guest'}`;
const ANIMALS = ['Owl', 'Otter', 'Crane', 'Koi', 'Panda', 'Fox', 'Heron', 'Lynx', 'Sparrow', 'Turtle', 'Dolphin', 'Robin'];

export function randomNickname() {
  const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  return `${animal} ${Math.floor(1000 + Math.random() * 9000)}`;
}

// The nickname saved in the profile comes first: it follows the account to every device.
export function savedNickname(uid, profile = null) {
  if (profile?.nickname) return profile.nickname;
  try {
    const saved = window.localStorage.getItem(nicknameKey(uid));
    if (saved) return saved;
  } catch {
    // storage blocked: fall through to a random nickname
  }
  const nickname = randomNickname();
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

// authorInfo: the optional year and department from forumAuthorInfo() in profileService.js.
export async function createThread(uid, form, authorInfo = {}) {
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
    ...authorInfo,
  });
  await commitWithPostLimit(uid, batch);
  rememberNickname(uid, form.nickname);
  return ref.id;
}

// The question's counter doesn't change yet: that happens when a moderator approves the answer.
export async function createReply(uid, threadId, form, authorInfo = {}) {
  const replyRef = doc(collection(db, 'forumThreads', threadId, 'replies'));
  const batch = writeBatch(db);
  batch.set(replyRef, {
    body: form.body.trim(),
    authorId: uid,
    authorName: form.nickname.trim(),
    status: 'pending',
    createdAt: serverTimestamp(),
    ...authorInfo,
  });
  await commitWithPostLimit(uid, batch);
  rememberNickname(uid, form.nickname);
  return replyRef.id;
}

// What changes on the question when a visible answer is hidden or deleted.
// If it was the best answer, the question is no longer marked as solved.
function withoutAnswer(thread, replyId) {
  return {
    replyCount: Math.max((thread.replyCount || 0) - 1, 0),
    ...(thread.acceptedReplyId === replyId ? { acceptedReplyId: '' } : {}),
  };
}

// Only the person who asked can do this (checked in firestore.rules). Pass '' to unmark.
export function markBestAnswer(threadId, replyId) {
  return updateDoc(doc(db, 'forumThreads', threadId), { acceptedReplyId: replyId });
}

// Authors "delete" by setting status to 'deleted' (the post disappears for everyone except moderators).
export function deleteOwnThread(threadId) {
  return updateDoc(doc(db, 'forumThreads', threadId), { status: 'deleted' });
}

// A visible answer also leaves the question's counter. lastRemovedReplyId tells firestore.rules which answer it was.
export function deleteOwnReply(threadId, replyId) {
  const threadRef = doc(db, 'forumThreads', threadId);
  const replyRef = doc(db, 'forumThreads', threadId, 'replies', replyId);
  return runTransaction(db, async (transaction) => {
    const reply = (await transaction.get(replyRef)).data();
    if (!reply || reply.status === 'deleted') return;
    if (reply.status === 'visible') {
      const thread = (await transaction.get(threadRef)).data();
      transaction.update(threadRef, { ...withoutAnswer(thread, replyId), lastRemovedReplyId: replyId });
    }
    transaction.update(replyRef, { status: 'deleted' });
  });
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

// replyCount is the number of visible answers. It changes in the same transaction as the answer,
// so each change counts once, even if two moderators click together.
// neverShown marks a rejected answer: only its first appearance moves the question up the list.
export function setReplyStatus(threadId, replyId, status) {
  const threadRef = doc(db, 'forumThreads', threadId);
  const replyRef = doc(db, 'forumThreads', threadId, 'replies', replyId);
  return runTransaction(db, async (transaction) => {
    const reply = (await transaction.get(replyRef)).data();
    if (!reply || reply.status === 'deleted' || reply.status === status) return;
    const thread = (await transaction.get(threadRef)).data();
    const firstTime = reply.status === 'pending' || reply.neverShown === true;
    transaction.update(replyRef, {
      status,
      neverShown: firstTime && status !== 'visible',
      moderatedAt: serverTimestamp(),
    });
    if (!thread) return;
    if (status === 'visible') {
      transaction.update(threadRef, {
        replyCount: (thread.replyCount || 0) + 1,
        ...(firstTime ? { lastReplyAt: serverTimestamp(), lastReplyId: replyId } : {}),
      });
    } else if (reply.status === 'visible') {
      transaction.update(threadRef, withoutAnswer(thread, replyId));
    }
  });
}

// Repairs counters and best answers saved before hidden and deleted answers were subtracted.
// Every change to a counted answer also updates its question, so if one happens during
// the count, the transaction starts again. Returns how many questions were corrected.
export async function recountAnswers() {
  const threads = await getDocs(collection(db, 'forumThreads'));
  let fixed = 0;
  for (const { id } of threads.docs) {
    const ref = doc(db, 'forumThreads', id);
    const changed = await runTransaction(db, async (transaction) => {
      const thread = (await transaction.get(ref)).data();
      if (!thread) return false;
      const answers = await getDocs(query(collection(db, 'forumThreads', id, 'replies'), where('status', '==', 'visible')));
      const best = thread.acceptedReplyId || '';
      const acceptedReplyId = answers.docs.some((answer) => answer.id === best) ? best : '';
      if (thread.replyCount === answers.size && best === acceptedReplyId) return false;
      transaction.update(ref, { replyCount: answers.size, acceptedReplyId });
      return true;
    });
    if (changed) fixed += 1;
  }
  return fixed;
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
