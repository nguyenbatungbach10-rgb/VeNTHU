// The optional profile: a default forum nickname, the year the student entered NTHU, their department,
// and whether to show year and department next to their nickname on new forum posts.
// Every field is optional. Only the owner can read or change it (firestore.rules -> match /profiles).
// It is never shown on reviews.
// Owner: Quang
import { deleteDoc, doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore/lite';
import { db } from '../firebase';
import { NICKNAME_MAX, NICKNAME_MIN } from '../config';
import { DEPARTMENTS } from '../data/constants';
import { charCount } from './reviewService';

// Not a year of entry, but still a valid answer.
export const OTHER_YEARS = ['grad', 'exchange'];
// What a forum post can say about its author (also in firestore.rules -> validAuthorInfo).
export const FORUM_YEARS = ['1', '2', '3', '4', '5+', 'grad', 'exchange'];

// The school year in the ROC calendar starts in August: 115 = August 2026 to July 2027.
export function currentSchoolYear(today = new Date()) {
  const year = today.getFullYear() - 1911;
  return today.getMonth() >= 7 ? year : year - 1;
}

// The years a student can pick, newest first.
export function entryYears(today = new Date()) {
  const now = currentSchoolYear(today);
  return Array.from({ length: 7 }, (_, i) => String(now - i));
}

// '1' to '4', '5+', 'grad' or 'exchange'. '' when the student didn't say.
// We store the year of entry, not "Year 1", so the profile stays right every new school year.
export function yearOfStudy(year, today = new Date()) {
  if (!year) return '';
  if (OTHER_YEARS.includes(year)) return year;
  const n = currentSchoolYear(today) - Number(year) + 1;
  if (!Number.isInteger(n) || n < 1) return '';
  return n >= 5 ? '5+' : String(n);
}

const isDepartment = (id) => DEPARTMENTS.some((d) => d.id === id);
const isYear = (year) => OTHER_YEARS.includes(year) || /^1\d\d$/.test(year);

// Keeps only the fields the student filled in. An empty field is not saved at all.
function cleanProfile(form) {
  const profile = {};
  const nickname = (form.nickname || '').trim();
  if (nickname) profile.nickname = nickname;
  if (isYear(form.year || '')) profile.year = form.year;
  if (isDepartment(form.departmentId)) profile.departmentId = form.departmentId;
  // Showing nothing makes no sense, so the switch is only kept when there is something to show.
  if (form.showOnForum && (profile.year || profile.departmentId)) profile.showOnForum = true;
  return profile;
}

// Returns a list of translation keys (empty = OK). Same limits as firestore.rules.
export function validateProfile(form) {
  const nickname = (form.nickname || '').trim();
  if (!nickname) return [];
  const n = charCount(nickname);
  return n < NICKNAME_MIN || n > NICKNAME_MAX || nickname.includes('@') ? ['forum.errNickname'] : [];
}

// null if the student has no profile, or if it can't be read.
export async function getProfile(uid) {
  try {
    const snap = await getDoc(doc(db, 'profiles', uid));
    return snap.exists() ? snap.data() : null;
  } catch {
    return null;
  }
}

// Replaces the whole profile, so a field left empty is removed from the server too.
// With nothing filled in, the profile is deleted. Returns what is saved now (or null).
export async function saveProfile(uid, form) {
  const profile = cleanProfile(form);
  if (Object.keys(profile).length === 0) {
    await deleteProfile(uid);
    return null;
  }
  await setDoc(doc(db, 'profiles', uid), { ...profile, updatedAt: serverTimestamp() });
  return profile;
}

export function deleteProfile(uid) {
  return deleteDoc(doc(db, 'profiles', uid));
}

// What a new forum post says about its author: nothing, unless they chose to show it.
// It is copied onto the post, so turning the switch off later doesn't change posts already written.
export function forumAuthorInfo(profile) {
  if (!profile?.showOnForum) return {};
  const info = {};
  const year = yearOfStudy(profile.year);
  if (year) info.authorYear = year;
  if (profile.departmentId) info.authorDept = profile.departmentId;
  return info;
}
