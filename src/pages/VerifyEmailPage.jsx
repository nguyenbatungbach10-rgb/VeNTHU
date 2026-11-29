// After sign-up: "check your NTHU inbox and click the link".
// Owner: Thinh
import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { resendVerificationEmail } from '../services/authService';
import Icon from '../components/Icon';
import { Alert, Loading } from '../components/Feedback';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function VerifyEmailPage() {
  const { user, loading, refreshUser } = useAuth();
  const { t } = useLanguage();
  useDocumentTitle(t('verify.title'));
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null); // { type, text }
  const [resent, setResent] = useState(false);

  // Check again automatically when the student comes back to this tab from their inbox,
  // and once when the page opens (the "Continue" button in the email opens it in a new tab).
  const waiting = Boolean(user && !user.emailVerified);
  useEffect(() => {
    if (!waiting) return undefined;
    const check = () => {
      if (document.visibilityState === 'visible') refreshUser().catch(() => {});
    };
    check();
    window.addEventListener('focus', check);
    document.addEventListener('visibilitychange', check);
    return () => {
      window.removeEventListener('focus', check);
      document.removeEventListener('visibilitychange', check);
    };
  }, [waiting, refreshUser]);

  if (loading) return <Loading />;
  if (!user) return <Navigate to="/login" replace />;

  if (user.emailVerified) {
    return (
      <div className="auth-page">
        <div className="card auth-card center">
          <Icon name="check" className="lock-icon" />
          <h1>{t('verify.doneTitle')}</h1>
          <p className="muted">{t('verify.doneText')}</p>
          <Link className="btn btn-primary" to="/browse">{t('verify.continue')}</Link>
        </div>
      </div>
    );
  }

  async function handleCheck() {
    setBusy(true);
    setMessage(null);
    try {
      const updated = await refreshUser();
      if (updated?.emailVerified) navigate('/browse');
      else setMessage({ type: 'warning', text: t('verify.notYet') });
    } catch {
      setMessage({ type: 'error', text: t('authErr.generic') });
    } finally {
      setBusy(false);
    }
  }

  async function handleResend() {
    setBusy(true);
    setMessage(null);
    try {
      await resendVerificationEmail();
      setResent(true);
      setMessage({ type: 'success', text: t('verify.resent') });
    } catch (err) {
      setMessage({ type: 'error', text: err?.code === 'auth/too-many-requests' ? t('authErr.tooMany') : t('authErr.generic') });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="card auth-card">
        <Icon name="mail" className="lock-icon" />
        <h1>{t('verify.title')}</h1>
        <p>{t('verify.text', { email: user.email })}</p>
        <ul className="muted small">
          <li>{t('verify.tipSpam')}</li>
        </ul>

        {message && <Alert type={message.type}>{message.text}</Alert>}

        <div className="stack">
          <button type="button" className="btn btn-primary btn-block" onClick={handleCheck} disabled={busy}>
            {t('verify.check')}
          </button>
          <button type="button" className="btn btn-ghost btn-block" onClick={handleResend} disabled={busy || resent}>
            {t('verify.resend')}
          </button>
        </div>
      </div>
    </div>
  );
}
