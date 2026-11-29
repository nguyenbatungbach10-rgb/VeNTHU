// Shown to visitors who are not signed in with a verified email (instead of review text, or the forum reply box).
// The texts can be changed with titleKey / textKey / buttonKey.
// Owner: Thinh
import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';

export default function SignInPrompt({ titleKey = 'lock.title', textKey = 'lock.text', buttonKey = 'lock.button' }) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();
  const next = encodeURIComponent(location.pathname + location.search);

  if (user && !user.emailVerified) {
    return (
      <div className="lock-card">
        <Icon name="mail" className="lock-icon" />
        <h3>{t('lock.verifyTitle')}</h3>
        <p className="muted">{t('lock.verifyText')}</p>
        <Link className="btn btn-primary" to="/verify">{t('lock.verifyButton')}</Link>
      </div>
    );
  }

  return (
    <div className="lock-card">
      <Icon name="lock" className="lock-icon" />
      <h3>{t(titleKey)}</h3>
      <p className="muted">{t(textKey)}</p>
      <Link className="btn btn-primary" to={`/login?next=${next}`}>{t(buttonKey)}</Link>
    </div>
  );
}
