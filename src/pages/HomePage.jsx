// Landing page: search box with the kites, how it works, top professors, popular courses, recent reviews, latest forum questions.
// Owner: Quang
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getCatalog, getRecentReviews } from '../services/catalogService';
import { getThreads } from '../services/forumService';
import { getStats } from '../services/stats';
import { MIN_REVIEWS_TO_RANK, SITE_NAME } from '../config';
import { CourseCard, ProfessorCard } from '../components/ItemCards';
import ReviewCard from '../components/ReviewCard';
import ThreadCard from '../components/ThreadCard';
import SignInPrompt from '../components/SignInPrompt';
import Disclaimer from '../components/Disclaimer';
import KiteSky from '../components/wind/KiteSky';
import Shore from '../components/wind/Shore';
import { Cloud, Kite, SkyEdge, Spot } from '../components/wind/WindArt';
import { Alert, EmptyState, Loading } from '../components/Feedback';
import useDocumentTitle from '../hooks/useDocumentTitle';

const KITE_COUNT = 5;
const STEP_SPOTS = ['reel', 'compare', 'note'];
const HERO_GUSTS = [
  'M-40 150 C120 60 250 220 430 140 C590 66 560 -60 470 -30 C410 -8 440 62 500 44',
  'M-40 330 C160 230 330 440 560 320 C760 214 706 90 606 124 C544 148 574 224 636 200',
];

// The headline blows in from the left, one word at a time (in Chinese, one phrase at a time).
function WindyTitle({ text }) {
  return (
    <h1 key={text}>
      {text.split(/ |(?<=，)/).map((word, i) => (
        <span key={`${word}-${i}`}>
          <motion.span
            className="hero-word"
            initial={{ opacity: 0, x: -70, skewX: 18 }}
            animate={{ opacity: 1, x: 0, skewX: 0 }}
            transition={{ type: 'spring', stiffness: 170, damping: 17, delay: 0.05 + i * 0.045 }}
          >
            {word}
          </motion.span>{/[a-z]/i.test(text) && ' '}
        </span>
      ))}
    </h1>
  );
}

// Search, compare, give back: one gust runs through the three steps as you scroll.
function HowItWorks() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'end 0.6'] });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section className="how" ref={ref}>
      <svg className="how-gust" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
        <motion.path
          style={{ pathLength: drawn }}
          d="M-20 90 C150 10 260 190 450 130 C590 86 640 214 730 174 C800 142 768 72 832 64"
        />
      </svg>
      {[1, 2, 3].map((n) => (
        <div key={n} className="how-step">
          <Spot name={STEP_SPOTS[n - 1]} />
          <h2>{t(`home.how${n}Title`)}</h2>
          <p>{t(`home.how${n}Text`)}</p>
        </div>
      ))}
    </section>
  );
}

export default function HomePage() {
  const { t } = useLanguage();
  useDocumentTitle('');
  const { isVerifiedUser, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [catalog, setCatalog] = useState(null);
  const [errorKey, setErrorKey] = useState('');
  const [recent, setRecent] = useState([]);
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    let active = true;
    getCatalog()
      .then((data) => active && setCatalog(data))
      .catch(() => active && setErrorKey('common.loadError'));
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    getThreads(3)
      .then((list) => active && setQuestions(list))
      .catch(() => active && setQuestions([]));
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isVerifiedUser) return undefined;
    let active = true;
    getRecentReviews(4)
      .then((list) => active && setRecent(list))
      .catch(() => active && setRecent([]));
    return () => {
      active = false;
    };
  }, [isVerifiedUser]);

  function handleSearch(event) {
    event.preventDefault();
    navigate(`/browse?q=${encodeURIComponent(search.trim())}`);
  }

  const professors = catalog?.professors || [];
  const courses = catalog?.courses || [];
  const topProfessors = professors
    .filter((p) => getStats(p).count >= MIN_REVIEWS_TO_RANK)
    .sort((a, b) => getStats(b).overall - getStats(a).overall)
    .slice(0, 3);
  const popularCourses = [...courses].sort((a, b) => getStats(b).count - getStats(a).count).slice(0, 4);
  const kiteCourses = [...courses]
    .filter((c) => getStats(c).count > 0)
    .sort((a, b) => getStats(b).count - getStats(a).count)
    .slice(0, KITE_COUNT);

  return (
    <div className="home">
      <section className="hero bleed">
        <Shore />
        <svg className="hero-gusts" viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {HERO_GUSTS.flatMap((d) => [0, 15, 30].map((y) => ({ d, y }))).map(({ d, y }, i) => (
            <motion.path
              key={`${d}-${y}`}
              d={d}
              transform={`translate(${y * -1.4} ${y})`}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: i * 0.09, ease: [0.3, 0.7, 0.2, 1] }}
            />
          ))}
        </svg>
        <Cloud className="cloud-a" />
        <Cloud className="cloud-b" />

        <div className="hero-text">
          <WindyTitle text={t('home.title')} />
          <p className="hero-sub">{t('home.subtitle', { site: SITE_NAME })}</p>
          <form className="search-box" onSubmit={handleSearch} role="search">
            <label htmlFor="home-search" className="sr-only">{t('home.searchLabel')}</label>
            <input
              id="home-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('home.searchPlaceholder')}
            />
            <button type="submit" className="btn">{t('home.searchButton')}</button>
          </form>
          <p className="hero-links">
            <Link to="/browse">{t('home.browseAll')}</Link>
            <Link to="/write">{t('home.writeOne')}</Link>
          </p>
        </div>
        {kiteCourses.length > 1 && <KiteSky courses={kiteCourses} />}
        <div className="hero-ground">
          <SkyEdge shape="bank" />
          {kiteCourses.length > 1 && <p className="kite-hint">{t('home.kiteHint')}</p>}
        </div>
      </section>

      <HowItWorks />

      <Disclaimer />

      {errorKey && <Alert type="error">{t(errorKey)}</Alert>}
      {!catalog && !errorKey && <Loading />}

      {catalog && professors.length === 0 && courses.length === 0 && (
        <EmptyState title={t('home.emptyTitle')}>
          <p className="muted">{isAdmin ? t('home.emptyAdmin') : t('home.emptyText')}</p>
          {isAdmin && <Link to="/admin" className="btn btn-primary">{t('nav.admin')}</Link>}
        </EmptyState>
      )}

      {topProfessors.length > 0 && (
        <section>
          <div className="section-head">
            <h2>{t('home.topProfessors')}</h2>
            <Link to="/browse?tab=professors">{t('common.seeAll')}</Link>
          </div>
          <div className="top-profs">
            {topProfessors.map((p, i) => <ProfessorCard key={p.id} professor={p} featured={i === 0} />)}
          </div>
        </section>
      )}

      {popularCourses.length > 0 && (
        <section>
          <div className="section-head">
            <h2>{t('home.popularCourses')}</h2>
            <Link to="/browse?tab=courses">{t('common.seeAll')}</Link>
          </div>
          <div className="course-list">
            {popularCourses.map((c) => <CourseCard key={c.id} course={c} />)}
          </div>
        </section>
      )}

      {catalog && (professors.length > 0 || courses.length > 0) && (
        <section>
          <div className="section-head">
            <h2>{t('home.recentReviews')}</h2>
          </div>
          {!isVerifiedUser && <SignInPrompt />}
          {isVerifiedUser && recent.length === 0 && <p className="muted">{t('home.noRecent')}</p>}
          <div className="stack">
            {recent.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                course={catalog.courseMap[review.courseId]}
                professor={catalog.professorMap[review.professorId]}
              />
            ))}
          </div>
        </section>
      )}

      {questions.length > 0 && (
        <section>
          <div className="section-head">
            <h2>{t('home.latestQuestions')}</h2>
            <Link to="/forum">{t('common.seeAll')}</Link>
          </div>
          <div className="stack">
            {questions.map((thread) => (
              <ThreadCard key={thread.id} thread={thread} courseMap={catalog?.courseMap} />
            ))}
          </div>
        </section>
      )}

      <section className="mentor bleed">
        <div className="container mentor-inner">
          <Kite kind="butterfly" />
          <h2>{t('home.mentorTitle')}</h2>
          <p>{t('home.mentorText')}</p>
          <div className="row wrap">
            <Link to="/forum/new" className="btn">{t('forum.ask')}</Link>
            <Link to="/forum" className="btn btn-ghost">{t('nav.forum')}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
