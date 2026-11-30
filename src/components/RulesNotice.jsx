// The first time someone opens the site: the posting rules in short, and what happens to posts
// and accounts that break them. Shown until the visitor presses "I understand", once per browser.
// Change RULES_VERSION when the rules change, and everyone sees the notice again.
// It is a native <dialog>: the page behind can't be clicked or tabbed to, and Esc closes it.
// Owner: Tung Bach
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_NAME } from '../config';

export const RULES_SEEN_KEY = 'venthu.rulesSeen';
const RULES_VERSION = '1';

// These pages already show the rules in full, so the notice waits until the visitor leaves them.
const FULL_RULES_PAGES = ['/rules', '/terms', '/privacy'];

// The short version reuses the lines of the Rules page, so the two always say the same thing.
const DO_RULES = ['rules.do1', 'rules.do3', 'rules.do4'];
const DONT_RULES = ['rules.dont1', 'rules.dont2', 'rules.dont3', 'rules.dont4'];
const WARNINGS = ['notice.warn1', 'notice.warn2', 'notice.warn3'];

function hasAgreed() {
  try {
    return localStorage.getItem(RULES_SEEN_KEY) === RULES_VERSION;
  } catch {
    return false; // storage blocked: show it, it can't be remembered anyway
  }
}

export default function RulesNotice() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const dialog = useRef(null);
  const title = useRef(null);
  // Esc or "I understand" closes it for this visit. Only "I understand" is remembered.
  const [open, setOpen] = useState(() => !hasAgreed());
  const show = open && !FULL_RULES_PAGES.includes(pathname);

  useEffect(() => {
    const box = dialog.current;
    if (!box) return;
    if (show && !box.open) {
      box.showModal();
      // Start at the top, not at the button at the bottom (on a phone the notice scrolls).
      title.current?.focus();
      box.scrollTop = 0;
    } else if (!show && box.open) {
      box.close();
    }
  }, [show]);

  function agree() {
    try {
      localStorage.setItem(RULES_SEEN_KEY, RULES_VERSION);
    } catch {
      // private browsing with storage blocked: it shows again next visit
    }
    setOpen(false);
  }

  if (!open) return null;

  return (
    <dialog
      ref={dialog}
      className="rules-notice"
      aria-labelledby="rules-notice-title"
      aria-describedby="rules-notice-intro"
      onCancel={() => setOpen(false)}
    >
      <h2 id="rules-notice-title" ref={title} tabIndex={-1}>{t('notice.title', { site: SITE_NAME })}</h2>
      <p id="rules-notice-intro">{t('notice.intro')}</p>

      <div className="rules-notice-lists">
        <section>
          <h3>{t('rules.doTitle')}</h3>
          <ul>{DO_RULES.map((key) => <li key={key}>{t(key)}</li>)}</ul>
        </section>
        <section>
          <h3>{t('rules.dontTitle')}</h3>
          <ul>{DONT_RULES.map((key) => <li key={key}>{t(key)}</li>)}</ul>
        </section>
      </div>

      <section className="rules-notice-warning" aria-labelledby="rules-notice-warn">
        <h3 id="rules-notice-warn">{t('notice.warnTitle')}</h3>
        <ul>{WARNINGS.map((key) => <li key={key}>{t(key)}</li>)}</ul>
      </section>

      <div className="rules-notice-actions">
        <button type="button" className="btn btn-primary" onClick={agree}>
          {t('notice.agree')}
        </button>
        <Link to="/rules">{t('notice.readAll')}</Link>
      </div>
    </dialog>
  );
}
