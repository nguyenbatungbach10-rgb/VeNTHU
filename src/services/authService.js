// Sign up, sign in, email verification and password reset.
// Owner: Thinh
import {
  createUserWithEmailAndPassword,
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

export async function signUp(email, password) {
  const credential = await createUserWithEmailAndPassword(auth, cleanEmail(email), password);
  await sendEmailVerification(credential.user);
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
  await sendEmailVerification(auth.currentUser);
}

export function resetPassword(email) {
  return sendPasswordResetEmail(auth, cleanEmail(email));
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
};

export function authErrorKey(error) {
  return ERROR_KEYS[error?.code] || 'authErr.generic';
}
