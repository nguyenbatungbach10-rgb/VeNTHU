// Landing page: search box, how it works, top professors, popular courses, recent reviews, latest forum questions.
// Owner: Quang
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
import { Alert, EmptyState, Loading } from '../components/Feedback';

export default function HomePage() {
  const { t } = useLanguage();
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

  return (
    <div className="stack-lg">
      <section className="hero">
        <p className="eyebrow">{t('home.eyebrow')}</p>
        <h1>{t('home.title')}</h1>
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
          <button type="submit" className="btn btn-primary">{t('home.searchButton')}</button>
        </form>
        <div className="hero-actions">
          <Link to="/browse" className="btn btn-light">{t('home.browseAll')}</Link>
          <Link to="/write" className="btn btn-outline-light">{t('home.writeOne')}</Link>
        </div>
      </section>

      <section className="grid three how-it-works">
        <div className="card">
          <span className="step-number">1</span>
          <h3>{t('home.how1Title')}</h3>
          <p className="muted">{t('home.how1Text')}</p>
        </div>
        <div className="card">
          <span className="step-number">2</span>
          <h3>{t('home.how2Title')}</h3>
          <p className="muted">{t('home.how2Text')}</p>
        </div>
        <div className="card">
          <span className="step-number">3</span>
          <h3>{t('home.how3Title')}</h3>
          <p className="muted">{t('home.how3Text')}</p>
        </div>
      </section>

      <Disclaimer />

      {errorKey && <Alert type="error">{t(errorKey)}</Alert>}
      {!catalog && !errorKey && <Loading />}

      {catalog && professors.length === 0 && courses.length === 0 && (
        <EmptyState icon="🌱" title={t('home.emptyTitle')}>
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
          <div className="grid three">
            {topProfessors.map((p) => <ProfessorCard key={p.id} professor={p} />)}
          </div>
        </section>
      )}

      {popularCourses.length > 0 && (
        <section>
          <div className="section-head">
            <h2>{t('home.popularCourses')}</h2>
            <Link to="/browse?tab=courses">{t('common.seeAll')}</Link>
          </div>
          <div className="grid two">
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

      <section className="card mentor-card">
        <h2>{t('home.mentorTitle')}</h2>
        <p>{t('home.mentorText')}</p>
        <div className="row wrap">
          <Link to="/forum/new" className="btn btn-primary">✋ {t('forum.ask')}</Link>
          <Link to="/forum" className="btn btn-ghost">{t('nav.forum')}</Link>
        </div>
      </section>
    </div>
  );
}
