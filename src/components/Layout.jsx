// The frame around every page: top navigation, language and light/dark toggles, footer.
// Owner: Thinh
import { Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { LANGUAGES, useLanguage } from '../i18n/LanguageContext';
import { signOutUser } from '../services/authService';
import { getModerationCounts } from '../services/moderationCounts';
import { getExamplesBanner } from '../services/catalogService';
import useTheme from '../hooks/useTheme';
import { SITE_NAME } from '../config';
import AccountMenu from './AccountMenu';
import Icon from './Icon';
import { Loading } from './Feedback';
import { BrandMark, BrandName, SkyEdge } from './wind/WindArt';

export default function Layout() {
  const { t, lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { user, isAdmin } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const still = useReducedMotion();
  const navigate = useNavigate();
  const { pathname, key } = useLocation();

  // Go back to the top and close the mobile menu when the page changes.
  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  }, [pathname]);

  // Also close the menu after a link to a section of the same page (e.g. /account#posts).
  useEffect(() => setMenuOpen(false), [key]);

  // Admins see how many reviews, forum posts and reports are waiting, e.g. "Admin (3)". Refreshed on every page change.
  const [waiting, setWaiting] = useState(0);
  useEffect(() => {
    if (!isAdmin) {
      setWaiting(0);
      return undefined;
    }
    let active = true;
    getModerationCounts()
      .then((counts) => active && setWaiting(counts.total))
      .catch(() => active && setWaiting(0));
    return () => {
      active = false;
    };
  }, [isAdmin, pathname]);

  // While example reviews count in the averages (a presentation), one line under the menu says so,
  // instead of a label on every review. Admin → Data switches it on and off.
  const [examplesBanner, setExamplesBanner] = useState(false);
  useEffect(() => {
    let active = true;
    getExamplesBanner()
      .then((on) => active && setExamplesBanner(on))
      .catch(() => active && setExamplesBanner(false));
    return () => {
      active = false;
    };
  }, [pathname]);

  // On a phone, the open menu pushes the horizon off the home page's first screen.
  // Close it and glide down, so the visitor sees the sun or the moon rise.
  function handleTheme() {
    const ground = menuOpen && !still && document.querySelector('.hero-ground');
    if (ground && ground.getBoundingClientRect().bottom > window.innerHeight) {
      setMenuOpen(false);
      menuButton.current.focus({ preventScroll: true });
      requestAnimationFrame(() => ground.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
    }
    toggleTheme();
  }

  async function handleSignOut() {
    await signOutUser();
    navigate('/');
  }

  const links = [
    { to: '/browse', label: t('nav.browse') },
    { to: '/forum', label: t('nav.forum') },
    { to: '/write', label: t('nav.write') },
    { to: '/rules', label: t('nav.rules') },
  ];
  if (isAdmin) links.push({ to: '/admin', label: waiting > 0 ? `${t('nav.admin')} (${waiting})` : t('nav.admin') });

  return (
    <div className="app-shell">
      <a href="#main" className="skip-link">{t('nav.skip')}</a>

      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand">
            <BrandMark />
            <BrandName />
          </Link>

          {/* On narrow screens the menu is folded away, so the Account page stays one tap away here. */}
          {user && (
            <Link to="/account" className="account-shortcut" title={user.email}>
              <Icon name="person" />
              <span className="sr-only">{t('nav.account')}</span>
            </Link>
          )}

          <button
            ref={menuButton}
            type="button"
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{t('nav.menu')}</span>
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>

          <nav id="main-nav" className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {links.map((link) => (
              <NavLink key={link.to} to={link.to}>
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && <motion.span layoutId="nav-mark" className="nav-mark" aria-hidden="true" />}
                  </>
                )}
              </NavLink>
            ))}

            <div className="nav-actions">
              <div className="lang-toggle" role="group" aria-label={t('nav.language')}>
                {LANGUAGES.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    className={lang === option.id ? 'active' : ''}
                    aria-pressed={lang === option.id}
                    onClick={() => setLang(option.id)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <button type="button" className="theme-toggle" onClick={handleTheme}>
                <span className="sr-only">{t(theme === 'dark' ? 'nav.toLight' : 'nav.toDark')}</span>
                {/* The icon is what is in the sky now. It leaves and rises the same way as on the home page. */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    className="theme-icon"
                    initial={{ y: 40 }}
                    animate={{ y: 0, transition: { duration: 0.5, ease: [0.16, 0.84, 0.3, 1] } }}
                    exit={{ y: -40, transition: { duration: 0.35, ease: [0.55, 0, 0.8, 0.5] } }}
                  >
                    <Icon name={theme === 'dark' ? 'moon' : 'sun'} />
                  </motion.span>
                </AnimatePresence>
              </button>

              {user ? (
                <AccountMenu onSignOut={handleSignOut} />
              ) : (
                <Link to="/login" className="btn btn-primary btn-sm">
                  {t('nav.signIn')}
                </Link>
              )}
            </div>
          </nav>
        </div>
      </header>

      {user && !user.emailVerified && pathname !== '/verify' && (
        <div className="verify-banner">
          <div className="container">
            {t('verify.banner')} <Link to="/verify">{t('verify.bannerLink')}</Link>
          </div>
        </div>
      )}

      {examplesBanner && <p className="examples-banner">{t('nav.examplesBanner')}</p>}

      <main id="main" className={`container main ${pathname === '/' ? 'main-home' : ''}`}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Suspense fallback={<Loading />}>
            <Outlet />
          </Suspense>
        </motion.div>
      </main>

      <footer className="footer">
        <SkyEdge shape="waves" />
        <div className="container footer-inner">
          <p className="footer-name"><BrandName /></p>
          <div>
            <p>{t('footer.tagline')}</p>
            <p className="small">{t('footer.notOfficial')}</p>
          </div>
          <nav className="footer-links" aria-label={SITE_NAME}>
            <Link to="/browse">{t('nav.browse')}</Link>
            <Link to="/forum">{t('nav.forum')}</Link>
            <Link to="/rules">{t('nav.rules')}</Link>
            <Link to="/privacy">{t('privacy.title')}</Link>
            <Link to="/terms">{t('terms.title')}</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
