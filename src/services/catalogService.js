// Reading professors, courses and approved reviews from Firestore.
// Owner: Quang
import { collection, doc, getDoc, getDocs, limit, orderBy, query, where } from 'firebase/firestore/lite';
import { db } from '../firebase';

// Saving Firestore reads (the free plan allows 50,000 reads per day):
// 1. Moderators keep ONE summary document, meta/catalog, with every professor and course
//    (see publishCatalogSummary in adminService.js). Visitors read that 1 document
//    instead of hundreds of separate ones.
// 2. The browser keeps the result in memory for a minute.
const CACHE_MS = 60 * 1000;
let cache = null;
let cacheTime = 0;

function withId(snap) {
  return { id: snap.id, ...snap.data() };
}

export function clearCatalogCache() {
  cache = null;
  cacheTime = 0;
  bannerCache = null;
}

// True while example reviews count in the averages (Admin → Data → "with ratings", for a presentation).
// Then one line at the top of every page says so (Layout.jsx). Tiny document, kept for a minute.
let bannerCache = null;
let bannerTime = 0;
export async function getExamplesBanner() {
  if (bannerCache !== null && Date.now() - bannerTime < CACHE_MS) return bannerCache;
  const snap = await getDoc(doc(db, 'meta', 'presentation'));
  bannerCache = snap.exists() && snap.data().examplesCounted === true;
  bannerTime = Date.now();
  return bannerCache;
}

// Reads every professor and course document (used by admins, and as a fallback before
// the summary document exists).
export async function getFullCatalogLists() {
  const [professorSnap, courseSnap] = await Promise.all([
    getDocs(collection(db, 'professors')),
    getDocs(collection(db, 'courses')),
  ]);
  return { professors: professorSnap.docs.map(withId), courses: courseSnap.docs.map(withId) };
}

// Returns { professors, courses, professorMap, courseMap }.
// Course entries here have no description/prerequisites: use getCourse(id) for those.
export async function getCatalog({ fresh = false } = {}) {
  if (!fresh && cache && Date.now() - cacheTime < CACHE_MS) return cache;
  let lists;
  const summary = fresh ? null : await getDoc(doc(db, 'meta', 'catalog'));
  if (summary?.exists()) {
    lists = { professors: summary.data().professors || [], courses: summary.data().courses || [] };
  } else {
    lists = await getFullCatalogLists();
  }
  const professors = [...lists.professors].sort((a, b) => a.name.localeCompare(b.name));
  const courses = [...lists.courses].sort((a, b) => a.code.localeCompare(b.code));
  cache = {
    professors,
    courses,
    professorMap: Object.fromEntries(professors.map((p) => [p.id, p])),
    courseMap: Object.fromEntries(courses.map((c) => [c.id, c])),
  };
  cacheTime = Date.now();
  return cache;
}

export async function getCourse(id) {
  const snap = await getDoc(doc(db, 'courses', id));
  return snap.exists() ? withId(snap) : null;
}

// field is 'professorId' or 'courseId'. Newest first.
// (Two "==" filters need no extra index; we sort here instead of in the query.)
export async function getApprovedReviewsFor(field, id) {
  const q = query(collection(db, 'reviews'), where(field, '==', id), where('status', '==', 'approved'));
  const snap = await getDocs(q);
  return snap.docs.map(withId).sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
}

// Needs the index in firestore.indexes.json (status + createdAt).
export async function getRecentReviews(count = 4) {
  const q = query(
    collection(db, 'reviews'),
    where('status', '==', 'approved'),
    orderBy('createdAt', 'desc'),
    limit(count),
  );
  const snap = await getDocs(q);
  return snap.docs.map(withId);
}

// Firestore Timestamp, Date, string or nothing -> Date or null
export function toDate(value) {
  if (!value) return null;
  if (typeof value.toDate === 'function') return value.toDate();
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function toMillis(value) {
  return toDate(value)?.getTime() || 0;
}

// sortBy: 'newest' | 'highest' | 'lowest'
// Example reviews (no ratings, written by the team) always come after real student reviews.
export function sortReviews(list, sortBy) {
  const real = list.filter((r) => !r.isExample);
  const examples = list.filter((r) => r.isExample);
  if (sortBy === 'highest') real.sort((a, b) => b.overall - a.overall);
  else if (sortBy === 'lowest') real.sort((a, b) => a.overall - b.overall);
  else real.sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
  examples.sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
  return [...real, ...examples];
}

// Search helper: "nguyen" finds "Nguyễn", "cs1350" finds "CS 1350".
export function normalize(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/\s+/g, '');
}

export function matchesSearch(fields, search) {
  const needle = normalize(search);
  if (!needle) return true;
  return fields.some((field) => normalize(field).includes(needle));
}
