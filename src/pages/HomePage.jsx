// Landing page: search box with the kites, how it works, popular courses, recent reviews, latest forum questions.
// Owner: Quang
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useInView, useScroll, useSpring } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getCatalog, getRecentReviews } from '../services/catalogService';
import { getThreads, getThreadsForDepartment } from '../services/forumService';
import { getStats } from '../services/stats';
import { MIN_REVIEWS_TO_RANK, SITE_NAME } from '../config';
import { findDepartment } from '../data/constants';
import { CourseCard } from '../components/ItemCards';
import ReviewCard from '../components/ReviewCard';
import ThreadCard from '../components/ThreadCard';
import SignInPrompt from '../components/SignInPrompt';
import Disclaimer from '../components/Disclaimer';
import ProfilePrompt from '../components/ProfilePrompt';
import Breeze from '../components/wind/Breeze';
import KiteSky from '../components/wind/KiteSky';
import Shore from '../components/wind/Shore';
import { Kite, SkyEdge, Spot } from '../components/wind/WindArt';
import { Alert, EmptyState, Loading } from '../components/Feedback';
import useDocumentTitle from '../hooks/useDocumentTitle';

const KITE_COUNT = 5;
const STEP_SPOTS = ['reel', 'compare', 'note'];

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
  const { t, pick } = useLanguage();
  useDocumentTitle('');
  const { isVerifiedUser, isAdmin, profile, loading } = useAuth();
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { initial: true });
  const [search, setSearch] = useState('');
  const [catalog, setCatalog] = useState(null);
  const [errorKey, setErrorKey] = useState('');
  const [recent, setRecent] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [questionsDept, setQuestionsDept] = useState(''); // set when the questions are about the student's department
  const myDept = profile?.departmentId || '';

  useEffect(() => {
    let active = true;
    getCatalog()
      .then((data) => active && setCatalog(data))
      .catch(() => active && setErrorKey('common.loadError'));
    return () => {
      active = false;
    };
  }, []);

  // Students who gave their department see the latest questions about it. Everyone else, or when there
  // are none yet (or the index isn't deployed), sees the latest questions in the whole forum.
  useEffect(() => {
    if (loading) return undefined;
    let active = true;
    async function load() {
      if (myDept) {
        const mine = await getThreadsForDepartment(myDept, 3).catch(() => []);
        if (mine.length) return [mine, myDept];
      }
      return [await getThreads(3), ''];
    }
    load()
      .then(([list, dept]) => {
        if (!active) return;
        setQuestions(list);
        setQuestionsDept(dept);
      })
      .catch(() => active && setQuestions([]));
    return () => {
      active = false;
    };
  }, [loading, myDept]);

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
  const popularCourses = [...courses].sort((a, b) => getStats(b).count - getStats(a).count).slice(0, 4);
  const kiteCourses = [...courses]
    .filter((c) => getStats(c).count >= MIN_REVIEWS_TO_RANK)
    .sort((a, b) => getStats(b).count - getStats(a).count)
    .slice(0, KITE_COUNT);

  return (
    <div className="home">
      {/* Off screen, the wind stops, so the rest of the page scrolls smoothly and saves battery. */}
      <section className={`hero bleed ${heroInView ? '' : 'is-paused'}`} ref={heroRef}>
        <Shore />
        <Breeze />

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
        {kiteCourses.length > 0 && <KiteSky courses={kiteCourses} />}
        <div className="hero-ground">
          <SkyEdge shape="bank" />
          {kiteCourses.length > 0 && <p className="kite-hint">{t('home.kiteHint')}</p>}
        </div>
      </section>

      <ProfilePrompt />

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

      {popularCourses.length > 0 && (
        <section>
          <div className="section-head">
            <h2>{t('home.popularCourses')}</h2>
            <Link to="/browse">{t('common.seeAll')}</Link>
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
            <h2>
              {questionsDept
                ? t('home.deptQuestions', { dept: pick(findDepartment(questionsDept).name) })
                : t('home.latestQuestions')}
            </h2>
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
