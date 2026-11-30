// How much is waiting for the moderators, shown next to the Admin link in the menu.
// Kept apart from adminService.js so the menu doesn't load all the admin code for every visitor.
// Owner: Tung Bach
import { collection, collectionGroup, getCount, query, where } from 'firebase/firestore/lite';
import { db } from '../firebase';

// A count query costs 1 read per 1,000 matching documents, so this stays cheap.
async function count(q) {
  const snap = await getCount(q);
  return snap.data().count;
}

// Returns { pending, forumPending, removal, reports, forumReports, total }. Admins only (firestore.rules).
export async function getModerationCounts() {
  const [pending, pendingQuestions, pendingAnswers, removal, reports, forumReports] = await Promise.all([
    count(query(collection(db, 'reviews'), where('status', '==', 'pending'))),
    count(query(collection(db, 'forumThreads'), where('status', '==', 'pending'))),
    count(query(collectionGroup(db, 'replies'), where('status', '==', 'pending'))),
    count(query(collection(db, 'reviews'), where('status', '==', 'approved'), where('removalRequested', '==', true))),
    count(query(collection(db, 'reports'), where('status', '==', 'open'))),
    count(query(collection(db, 'forumReports'), where('status', '==', 'open'))),
  ]);
  const forumPending = pendingQuestions + pendingAnswers;
  return {
    pending,
    forumPending,
    removal,
    reports,
    forumReports,
    total: pending + forumPending + removal + reports + forumReports,
  };
}
