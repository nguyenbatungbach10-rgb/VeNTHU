// Sign in / create account / forgot password, all on one page.
// Owner: Thinh
import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { authErrorKey, resetPassword, signIn, signUp } from '../services/authService';
import Shore from '../components/wind/Shore';
import { Cloud, Kite, SkyEdge } from '../components/wind/WindArt';
import { Alert } from '../components/Feedback';
import { InlineText } from '../components/LegalText';
import useDocumentTitle from '../hooks/useDocumentTitle';

// Only allow redirects inside our own site (protects against "open redirect" tricks).
function safePath(path) {
  return path && path.startsWith('/') && !path.startsWith('//') ? path : '/';
}

export default function LoginPage() {
  const { t } = useLanguage();
  useDocumentTitle(t('nav.signIn'));
  const { user } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safePath(params.get('next'));

  const [mode, setMode] = useState('signin'); // 'signin' | 'signup' | 'reset'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agree, setAgree] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  // Already signed in? Move on.
  useEffect(() => {
    if (!user) return;
    if (user.emailVerified) navigate(next, { replace: true });
    else navigate('/verify', { replace: true });
  }, [user, next, navigate]);

  function switchMode(nextMode) {
    setMode(nextMode);
    setError('');
    setInfo('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setInfo('');

    if (mode === 'signup') {
      if (password.length < 8) return setError(t('authErr.weakPassword'));
      if (password !== confirm) return setError(t('authErr.passwordMismatch'));
      if (!agree) return setError(t('authErr.mustAgree'));
      if (!agreeTerms) return setError(t('authErr.mustAgreeTerms'));
    }

    setBusy(true);
    try {
      if (mode === 'signin') await signIn(email, password);
      if (mode === 'signup') await signUp(email, password);
      if (mode === 'reset') {
        await resetPassword(email);
        setInfo(t('login.resetSent'));
      }
    } catch (err) {
      setError(t(authErrorKey(err)));
    } finally {
      setBusy(false);
    }
    return undefined;
  }

  return (
    <div className="auth-page">
      <div className="auth-poster" aria-hidden="true">
        <Shore />
        <p>{t('home.title')}</p>
        <Cloud />
        <Kite kind="fish" />
        <SkyEdge shape="bank" />
      </div>
      <div className="card auth-card">
        <h1>{mode === 'signup' ? t('login.signupTitle') : mode === 'reset' ? t('login.resetTitle') : t('login.title')}</h1>
        <p className="muted">{t('login.subtitle')}</p>

        {mode !== 'reset' && (
          <div className="tabs" role="tablist">
            <button type="button" role="tab" aria-selected={mode === 'signin'} className={mode === 'signin' ? 'active' : ''} onClick={() => switchMode('signin')}>
              {t('login.tabSignIn')}
            </button>
            <button type="button" role="tab" aria-selected={mode === 'signup'} className={mode === 'signup' ? 'active' : ''} onClick={() => switchMode('signup')}>
              {t('login.tabSignUp')}
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="stack">
          <label className="field">
            <span>{t('login.email')}</span>
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('login.emailPlaceholder')}
            />
            {mode === 'signup' && <small className="muted">{t('login.emailHint')}</small>}
          </label>

          {mode !== 'reset' && (
            <label className="field">
              <span>{t('login.password')}</span>
              <input
                type="password"
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                required
                minLength={mode === 'signup' ? 8 : undefined}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
          )}

          {mode === 'signup' && (
            <>
              <label className="field">
                <span>{t('login.confirmPassword')}</span>
                <input type="password" autoComplete="new-password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} />
              </label>
              <label className="checkbox">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                <span>
                  {t('login.agree')} <Link to="/rules" target="_blank">{t('nav.rules')}</Link>
                </span>
              </label>
              <label className="checkbox">
                <input type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} />
                <span><InlineText text={t('login.agreeTerms')} newTab /></span>
              </label>
            </>
          )}

          {error && <Alert type="error">{error}</Alert>}
          {info && <Alert type="success">{info}</Alert>}

          <button type="submit" className="btn btn-primary btn-block" disabled={busy}>
            {busy ? t('common.pleaseWait') : mode === 'signup' ? t('login.createAccount') : mode === 'reset' ? t('login.sendReset') : t('login.signIn')}
          </button>
        </form>

        <div className="auth-links">
          {mode === 'signin' && (
            <button type="button" className="link-button" onClick={() => switchMode('reset')}>
              {t('login.forgot')}
            </button>
          )}
          {mode === 'reset' && (
            <button type="button" className="link-button" onClick={() => switchMode('signin')}>
              {t('login.backToSignIn')}
            </button>
          )}
        </div>

        <p className="muted small">{t('login.privacyNote')}</p>
      </div>
    </div>
  );
}
