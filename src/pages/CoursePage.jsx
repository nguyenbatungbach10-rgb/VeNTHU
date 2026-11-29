// One course: description, prerequisites, who teaches it (compared side by side) and reviews.
// Owner: Quang
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { COURSE_LANGUAGES, SKILLS, findDepartment } from '../data/constants';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getApprovedReviewsFor, getCatalog, getCourse, sortReviews } from '../services/catalogService';
import { getThreadsForCourse } from '../services/forumService';
import { getStats } from '../services/stats';
import RatingSummary from '../components/RatingSummary';
import ReviewCard from '../components/ReviewCard';
import TagList from '../components/TagList';
import ThreadCard from '../components/ThreadCard';
import SignInPrompt from '../components/SignInPrompt';
import Disclaimer from '../components/Disclaimer';
import { ScoreBadge } from '../components/Stars';
import { Alert, EmptyState, Loading } from '../components/Feedback';
import { Cloth, PageBand } from '../components/wind/WindArt';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function CoursePage() {
  const { courseId } = useParams();
  const { t, pick } = useLanguage();
  const { isVerifiedUser } = useAuth();
  const [page, setPage] = useState({ loading: true, course: null, catalog: null, failed: false });
  const [reviews, setReviews] = useState(null);
  const [professorFilter, setProfessorFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [questions, setQuestions] = useState([]);
  useDocumentTitle(page.course ? `${page.course.code} ${page.course.name}` : '');

  useEffect(() => {
    let active = true;
    setPage({ loading: true, course: null, catalog: null, failed: false });
    Promise.all([getCourse(courseId), getCatalog()])
      .then(([course, catalog]) => active && setPage({ loading: false, course, catalog, failed: false }))
      .catch(() => active && setPage({ loading: false, course: null, catalog: null, failed: true }));
    return () => {
      active = false;
    };
  }, [courseId]);

  useEffect(() => {
    let active = true;
    getThreadsForCourse(courseId)
      .then((list) => active && setQuestions(list))
      .catch(() => active && setQuestions([]));
    return () => {
      active = false;
    };
  }, [courseId]);

  useEffect(() => {
    if (!isVerifiedUser) {
      setReviews(null);
      return undefined;
    }
    let active = true;
    getApprovedReviewsFor('courseId', courseId)
      .then((list) => active && setReviews(list))
      .catch(() => active && setReviews([]));
    return () => {
      active = false;
    };
  }, [courseId, isVerifiedUser]);

  const visibleReviews = useMemo(() => {
    if (!reviews) return [];
    const filtered = professorFilter ? reviews.filter((r) => r.professorId === professorFilter) : reviews;
    return sortReviews(filtered, sortBy);
  }, [reviews, professorFilter, sortBy]);

  if (page.loading) return <Loading />;
  if (page.failed) return <Alert type="error">{t('common.loadError')}</Alert>;
  if (!page.course) {
    return (
      <EmptyState title={t('course.notFound')}>
        <Link to="/browse?tab=courses" className="btn btn-primary">{t('nav.browse')}</Link>
      </EmptyState>
    );
  }

  const { course, catalog } = page;
  const stats = getStats(course);
  const dept = findDepartment(course.departmentId);
  const language = COURSE_LANGUAGES[course.language];
  const teachers = (course.professorIds || []).map((id) => catalog.professorMap[id]).filter(Boolean);

  return (
    <div className="stack-lg">
      <PageBand tone="sky" departmentId={dept.id}>
        <nav className="breadcrumb small" aria-label="breadcrumb">
          <Link to="/browse">{t('nav.browse')}</Link> › <Link to="/browse?tab=courses">{t('browse.courses')}</Link> ›{' '}
          <span>{course.code}</span>
        </nav>

        <header className="profile-head">
          <div className="course-code course-code-lg">
            <Cloth departmentId={dept.id} />
            <span>{course.code}</span>
          </div>
          <div className="profile-title">
            <h1>
              {course.name} {course.nameZh && <span className="muted">{course.nameZh}</span>}
            </h1>
            <p className="muted">
              <Link to={`/browse?tab=courses&dept=${dept.id}`}>{pick(dept.name)}</Link> · {t('card.credits', { n: course.credits })}
              {language && ` · ${pick(language)}`}
            </p>
            {course.isDemo && <span className="badge badge-demo">{t('common.demo')}</span>}
          </div>
          <Link to={`/write?course=${course.id}`} className="btn btn-primary">{t('course.write')}</Link>
        </header>
      </PageBand>

      <div className="grid sidebar">
        <div className="stack">
          {course.description && (
            <section className="card">
              <h2 className="h3">{t('course.about')}</h2>
              <p>{course.description}</p>
              {course.skills?.length > 0 && (
                <p className="small muted">
                  {t('course.skills')}: {course.skills.map((s) => pick(SKILLS[s])).filter(Boolean).join(', ')}
                </p>
              )}
            </section>
          )}
          <section className="card">
            <h2 className="h3">{t('course.prerequisites')}</h2>
            {course.prerequisites?.length ? (
              <ul>{course.prerequisites.map((p) => <li key={p}>{p}</li>)}</ul>
            ) : (
              <p className="muted">{t('course.noPrerequisites')}</p>
            )}
          </section>
        </div>
        <div className="stack">
          <RatingSummary stats={stats} />
          {stats.topTags.length > 0 && (
            <section className="card">
              <h2 className="h3">{t('professor.commonTags')}</h2>
              <TagList tags={stats.topTags} showCounts />
            </section>
          )}
        </div>
      </div>

      <section className="card">
        <h2 className="h3">{t('course.whoTeaches')}</h2>
        <p className="muted small">{t('course.compareHint')}</p>
        <div className="table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">{t('course.professor')}</th>
                <th scope="col">{t('course.overall')}</th>
                <th scope="col">{t('stats.difficulty')}</th>
                <th scope="col">{t('stats.hoursPerWeek')}</th>
                <th scope="col">{t('stats.wouldTakeAgain')}</th>
                <th scope="col">{t('course.reviewCount')}</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((prof) => {
                const s = course.statsByProfessor?.[prof.id];
                return (
                  <tr key={prof.id}>
                    <th scope="row"><Link to={`/professors/${prof.id}`}>{prof.name}</Link></th>
                    <td><ScoreBadge value={s?.overall || 0} count={s?.count || 0} size="sm" /></td>
                    <td>{s?.count ? s.difficulty.toFixed(1) : '–'}</td>
                    <td>{s?.count ? t('stats.hoursValue', { h: s.hours }) : '–'}</td>
                    <td>{s?.count ? `${s.wouldTakeAgainPct}%` : '–'}</td>
                    <td>{s?.count || 0}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="stack">
        <div className="section-head">
          <h2>{t('course.questions')}</h2>
          <Link to={`/forum/new?course=${course.id}`} className="btn btn-ghost btn-sm">{t('course.askAbout')}</Link>
        </div>
        {questions.length === 0 && <p className="muted">{t('course.noQuestions')}</p>}
        {questions.slice(0, 3).map((thread) => (
          <ThreadCard key={thread.id} thread={thread} courseMap={catalog.courseMap} />
        ))}
        {questions.length > 3 && <Link to="/forum">{t('common.seeAll')}</Link>}
      </section>

      <Disclaimer compact />

      <section className="stack">
        <div className="section-head">
          <h2>{t('professor.reviews', { n: stats.count })}</h2>
          {reviews && reviews.length > 0 && (
            <div className="row wrap">
              <select aria-label={t('course.filterProfessor')} value={professorFilter} onChange={(e) => setProfessorFilter(e.target.value)}>
                <option value="">{t('course.allProfessors')}</option>
                {teachers.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              <select aria-label={t('browse.sort')} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="newest">{t('sort.newest')}</option>
                <option value="highest">{t('sort.highest')}</option>
                <option value="lowest">{t('sort.lowest')}</option>
              </select>
            </div>
          )}
        </div>

        {!isVerifiedUser && <SignInPrompt />}
        {isVerifiedUser && reviews === null && <Loading />}
        {isVerifiedUser && reviews && reviews.length === 0 && (
          <EmptyState title={t('professor.noReviewsYet')}>
            <Link to={`/write?course=${course.id}`} className="btn btn-primary">{t('professor.beFirst')}</Link>
          </EmptyState>
        )}
        {visibleReviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            professor={catalog.professorMap[review.professorId]}
            showCourse={false}
          />
        ))}
      </section>
    </div>
  );
}
