// Owner: Thinh
// Keeps track of who is signed in. Use it in any component:
//   const { user, loading, isAdmin, isVerifiedUser, refreshUser } = useAuth();
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, reload } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore/lite';
import { auth, db } from '../firebase';

const AuthContext = createContext(null);

// We keep a small plain object instead of the Firebase user so React re-renders when it changes.
function toAccount(firebaseUser) {
  if (!firebaseUser) return null;
  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email || '',
    emailVerified: firebaseUser.emailVerified,
  };
}

async function checkAdmin(firebaseUser) {
  if (!firebaseUser) return false;
  try {
    const snap = await getDoc(doc(db, 'admins', firebaseUser.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return undefined;
    }
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(toAccount(firebaseUser));
      setIsAdmin(await checkAdmin(firebaseUser));
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // Call this after the student clicks the link in the verification email.
  const refreshUser = useCallback(async () => {
    const current = auth?.currentUser;
    if (!current) return null;
    await reload(current);
    // Get a fresh token so the security rules also see email_verified = true.
    await current.getIdToken(true);
    const next = toAccount(auth.currentUser);
    setUser(next);
    setIsAdmin(await checkAdmin(auth.currentUser));
    return next;
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAdmin,
      // Any email address works, as long as it has been verified.
      isVerifiedUser: Boolean(user && user.emailVerified),
      refreshUser,
    }),
    [user, loading, isAdmin, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
