// The signed-in student's menu in the header: one button with their name that opens
// My profile, My reviews, My forum posts and Sign out. It takes the place of the email name and
// the Sign out button, so the page links (Browse, Forum…) keep their room.
// When the header is folded into the ☰ menu (narrow screens), the same links are listed there
// under "Account" instead (styles.css hides the button there).
// Owner: Quang
import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import Icon from './Icon';

export default function AccountMenu({ onSignOut }) {
  const { t } = useLanguage();
  const { user, profile } = useAuth();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const button = useRef(null);
  const panelId = useId();
  const location = useLocation();

  // Close it when the page changes, on a click outside, or with Escape (focus goes back to the button).
  useEffect(() => setOpen(false), [location.pathname, location.hash]);
  useEffect(() => {
    if (!open) return undefined;
    function handleClick(event) {
      if (!box.current?.contains(event.target)) setOpen(false);
    }
    function handleKey(event) {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    }
    document.addEventListener('pointerdown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  // The forum nickname from the profile if there is one, otherwise the start of the email.
  const name = profile?.nickname || user.email.split('@')[0];
  const items = [
    { to: '/account#profile', label: t('profile.title') },
    { to: '/account#reviews', label: t('account.myReviews') },
    { to: '/account#posts', label: t('account.myPosts') },
  ];

  return (
    <div className={`account-menu ${open ? 'open' : ''}`} ref={box}>
      <button
        ref={button}
        type="button"
        className="btn btn-ghost btn-sm account-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        title={user.email}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name="person" />
        <span className="account-name">{name}</span>
        <span className="account-caret" aria-hidden="true">▾</span>
        <span className="sr-only">{t('nav.account')}</span>
      </button>
      <div className="account-panel" id={panelId}>
        <p className="account-heading">
          <span>{t('nav.account')}</span>
          <span className="account-email">{user.email}</span>
        </p>
        <ul>
          {items.map((item) => (
            <li key={item.to}>
              <Link to={item.to} onClick={() => setOpen(false)}>{item.label}</Link>
            </li>
          ))}
          <li>
            <button type="button" className="account-signout" onClick={onSignOut}>{t('nav.signOut')}</button>
          </li>
        </ul>
      </div>
    </div>
  );
}
