// DEMO ONLY (npm run demo). A tiny in-memory stand-in for Firebase, filled with src/data/sampleData.js,
// so anyone can work on the UI without Firebase keys. vite.config.js swaps it in only in "demo" mode:
// it is never part of `npm run build`. Nothing is saved: reloading the page resets everything.
// Sign in with any email and password to see the pages for verified students.
// Use an email that starts with "admin" to see the moderator pages too.
// It does NOT check firestore.rules, so always test permissions against a real Firebase project.
import { SAMPLE_COURSES, SAMPLE_PROFESSORS, SAMPLE_REVIEWS, SAMPLE_THREADS } from '../src/data/sampleData';
import { computeStats } from '../src/services/stats';

const store = new Map(); // 'reviews/demo-01' -> data

// ---------- firebase/app ----------
export const initializeApp = () => ({});

// ---------- firebase/auth ----------
const auth = { currentUser: null };
const listeners = new Set();
export const getAuth = () => auth;

function setUser(email) {
  auth.currentUser = email
    ? { uid: email, email, emailVerified: true, getIdToken: async () => 'demo' }
    : null;
  if (email?.startsWith('admin')) store.set(`admins/${email}`, {});
  listeners.forEach((listener) => listener(auth.currentUser));
  return { user: auth.currentUser };
}

export function onAuthStateChanged(_auth, listener) {
  listeners.add(listener);
  Promise.resolve().then(() => listeners.has(listener) && listener(auth.currentUser));
  return () => listeners.delete(listener);
}
export const signInWithEmailAndPassword = async (_auth, email) => setUser(email);
export const createUserWithEmailAndPassword = async (_auth, email) => setUser(email);
export const signOut = async () => setUser(null);
export const sendEmailVerification = async () => {};
export const sendPasswordResetEmail = async () => {};
export const reload = async () => {};
export const EmailAuthProvider = { credential: (email, password) => ({ email, password }) };
export const reauthenticateWithCredential = async () => {};
export const deleteUser = async () => setUser(null);

// ---------- firebase/firestore ----------
export class Timestamp {
  constructor(date) {
    this.date = date;
  }
  static fromDate(date) {
    return new Timestamp(date);
  }
  toDate() {
    return this.date;
  }
}

const INCREMENT = Symbol('increment');
export const getFirestore = () => ({ path: '' });
export const serverTimestamp = () => new Timestamp(new Date());
export const increment = (by) => ({ [INCREMENT]: by });

const join = (parent, parts) => [parent.path, ...parts].filter(Boolean).join('/');
export const collection = (parent, ...parts) => ({ path: join(parent, parts), filters: [] });
export const collectionGroup = (_db, name) => ({ group: name, filters: [] });
export function doc(parent, ...parts) {
  const path = join(parent, parts.length ? parts : [crypto.randomUUID().slice(0, 8)]);
  return { path, id: path.split('/').pop() };
}

const snapshot = (path) => ({
  id: path.split('/').pop(),
  ref: { path, parent: { parent: { id: path.split('/').at(-3) } } },
  exists: () => store.has(path),
  data: () => ({ ...store.get(path) }),
});
export const getDoc = async (ref) => snapshot(ref.path);
export const deleteDoc = async (ref) => {
  store.delete(ref.path);
};

const sortable = (value) => (value instanceof Timestamp ? value.date.getTime() : value);
export const where = (field, op, value) => (docs) =>
  docs.filter((d) => (op === 'array-contains' ? (d.data()[field] || []).includes(value) : d.data()[field] === value));
export const orderBy = (field, direction) => (docs) =>
  [...docs].sort((a, b) => (sortable(a.data()[field]) - sortable(b.data()[field])) * (direction === 'desc' ? -1 : 1));
export const limit = (max) => (docs) => docs.slice(0, max);
export const query = (ref, ...filters) => ({ ...ref, filters });

export async function getDocs({ path, group, filters }) {
  const depth = group ? 0 : path.split('/').length + 1;
  const all = [...store.keys()]
    .filter((key) => (group
      ? key.split('/').at(-2) === group
      : key.startsWith(`${path}/`) && key.split('/').length === depth))
    .map(snapshot);
  const docs = filters.reduce((list, filter) => filter(list), all);
  return { docs, size: docs.length, empty: docs.length === 0 };
}

export async function getCount(q) {
  const { size } = await getDocs(q);
  return { data: () => ({ count: size }) };
}

export async function setDoc(ref, data, options) {
  store.set(ref.path, options?.merge ? { ...store.get(ref.path), ...data } : { ...data });
}
export async function updateDoc(ref, changes) {
  const next = { ...store.get(ref.path) };
  Object.entries(changes).forEach(([key, value]) => {
    next[key] = value?.[INCREMENT] ? (next[key] || 0) + value[INCREMENT] : value;
  });
  store.set(ref.path, next);
}
export function writeBatch() {
  const writes = [];
  return {
    set: (...args) => writes.push(() => setDoc(...args)),
    update: (...args) => writes.push(() => updateDoc(...args)),
    delete: (ref) => writes.push(async () => store.delete(ref.path)),
    commit: async () => {
      for (const write of writes) await write();
    },
  };
}

export async function runTransaction(_db, work) {
  const batch = writeBatch();
  const result = await work({ get: getDoc, set: batch.set, update: batch.update, delete: batch.delete });
  await batch.commit();
  return result;
}

// ---------- demo data (same shape as loadDemoData in adminService.js) ----------
const time = (text) => Timestamp.fromDate(new Date(text));

SAMPLE_PROFESSORS.forEach(({ id, ...professor }) => {
  store.set(`professors/${id}`, { ...professor, isDemo: true });
});
SAMPLE_COURSES.forEach(({ id, ...course }) => {
  const mine = SAMPLE_REVIEWS.filter((r) => r.courseId === id);
  store.set(`courses/${id}`, {
    ...course,
    isDemo: true,
    stats: computeStats(mine),
  });
});
SAMPLE_REVIEWS.forEach(({ id, createdAt, ...review }) => {
  store.set(`reviews/${id}`, { ...review, status: 'approved', isDemo: true, createdAt: time(createdAt) });
});
SAMPLE_THREADS.forEach(({ id, createdAt, replies, acceptedReply, ...thread }) => {
  const last = replies[replies.length - 1];
  store.set(`forumThreads/${id}`, {
    ...thread,
    status: 'visible',
    isDemo: true,
    createdAt: time(createdAt),
    lastReplyAt: time(last ? last.createdAt : createdAt),
    replyCount: replies.length,
    lastReplyId: last?.id || '',
    acceptedReplyId: acceptedReply || '',
  });
  replies.forEach(({ id: replyId, createdAt: repliedAt, ...reply }) => {
    store.set(`forumThreads/${id}/replies/${replyId}`, {
      ...reply,
      status: 'visible',
      isDemo: true,
      createdAt: time(repliedAt),
    });
  });
});
