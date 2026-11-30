// Sign up, sign in, email verification and password reset.
// Owner: Thinh
import {
  EmailAuthProvider,
  createUserWithEmailAndPassword,
  deleteUser,
  reauthenticateWithCredential,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth } from '../firebase';

function venthuError(code) {
  const error = new Error(code);
  error.code = code;
  return error;
}

function cleanEmail(email) {
  return email.trim().toLowerCase();
}

// After clicking the link in an email, Firebase shows a short confirmation page with a
// "Continue" button that brings the student back to this site.
// The site's domain (e.g. venthu.vercel.app) must be listed in Firebase console ->
// Authentication -> Settings -> Authorized domains. If it is not, Firebase refuses the
// return link, and we send the same email without it so sign-up still works.
const CONTINUE_URL_ERRORS = ['auth/unauthorized-continue-uri', 'auth/invalid-continue-uri', 'auth/missing-continue-uri'];

async function withContinueUrl(send, path) {
  try {
    await send({ url: `${window.location.origin}${path}` });
  } catch (error) {
    if (!CONTINUE_URL_ERRORS.includes(error?.code)) throw error;
    await send(undefined);
  }
}

function sendVerification(user) {
  return withContinueUrl((settings) => sendEmailVerification(user, settings), '/verify');
}

export async function signUp(email, password) {
  const credential = await createUserWithEmailAndPassword(auth, cleanEmail(email), password);
  await sendVerification(credential.user);
  return credential.user;
}

export async function signIn(email, password) {
  const credential = await signInWithEmailAndPassword(auth, cleanEmail(email), password);
  return credential.user;
}

export function signOutUser() {
  return signOut(auth);
}

export async function resendVerificationEmail() {
  if (!auth.currentUser) throw venthuError('venthu/not-signed-in');
  await sendVerification(auth.currentUser);
}

export function resetPassword(email) {
  return withContinueUrl((settings) => sendPasswordResetEmail(auth, cleanEmail(email), settings), '/login');
}

// Deleting an account needs a fresh sign-in, so we ask for the password again first.
export async function confirmPassword(password) {
  const user = auth.currentUser;
  if (!user) throw venthuError('venthu/not-signed-in');
  await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, password));
}

// Removes the sign-in account itself (the email address). Call confirmPassword first.
export async function deleteCurrentAccount() {
  if (!auth.currentUser) throw venthuError('venthu/not-signed-in');
  await deleteUser(auth.currentUser);
}

// Turns a Firebase error into a translation key (see src/i18n/translations.js -> "authErr.*").
const ERROR_KEYS = {
  'venthu/not-signed-in': 'authErr.notSignedIn',
  'auth/email-already-in-use': 'authErr.emailInUse',
  'auth/invalid-credential': 'authErr.wrongPassword',
  'auth/wrong-password': 'authErr.wrongPassword',
  'auth/user-not-found': 'authErr.wrongPassword',
  'auth/invalid-email': 'authErr.invalidEmail',
  'auth/weak-password': 'authErr.weakPassword',
  'auth/too-many-requests': 'authErr.tooMany',
  'auth/network-request-failed': 'authErr.network',
  'auth/missing-password': 'authErr.wrongPassword',
  'auth/requires-recent-login': 'authErr.recentLogin',
};

export function authErrorKey(error) {
  return ERROR_KEYS[error?.code] || 'authErr.generic';
}
