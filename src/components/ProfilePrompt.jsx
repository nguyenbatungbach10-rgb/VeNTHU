// A one-time invitation on the home page to fill in the optional profile.
// Shown to verified students without a profile, until they click either button. It never comes back
// on this browser after that, and filling in nothing is fine.
// Owner: Quang
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_NAME } from '../config';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';

const seenKey = (uid) => `venthu.profilePrompt.${uid}`;

function wasSeen(uid) {
  try {
    return window.localStorage.getItem(seenKey(uid)) === 'seen';
  } catch {
    return true; // storage blocked: better not to show it on every visit
  }
}

export default function ProfilePrompt() {
  const { t } = useLanguage();
  const { user, isVerifiedUser, profile } = useAuth();
  const [hidden, setHidden] = useState(false);

  if (!isVerifiedUser || profile || hidden || wasSeen(user.uid)) return null;

  function markSeen() {
    try {
      window.localStorage.setItem(seenKey(user.uid), 'seen');
    } catch {
      // ignore
    }
    setHidden(true);
  }

  return (
    <aside className="card profile-prompt" aria-labelledby="profile-prompt-title">
      <h2 id="profile-prompt-title" className="h4">{t('profile.promptTitle', { site: SITE_NAME })}</h2>
      <p className="muted small">{t('profile.promptText')}</p>
      <div className="row wrap">
        <Link to="/account" className="btn btn-primary btn-sm" onClick={markSeen}>{t('profile.promptAdd')}</Link>
        <button type="button" className="btn btn-ghost btn-sm" onClick={markSeen}>{t('profile.promptLater')}</button>
      </div>
    </aside>
  );
}
