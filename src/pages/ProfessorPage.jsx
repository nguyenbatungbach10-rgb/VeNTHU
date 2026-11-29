// One professor: ratings, courses taught, common tags and all approved reviews.
// Owner: Quang
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findDepartment } from '../data/constants';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getApprovedReviewsFor, getCatalog, getProfessor, sortReviews } from '../services/catalogService';
import { getStats } from '../services/stats';
import RatingSummary from '../components/RatingSummary';
import ReviewCard from '../components/ReviewCard';
import TagList from '../components/TagList';
import SignInPrompt from '../components/SignInPrompt';
import Disclaimer from '../components/Disclaimer';
import { initials } from '../components/ItemCards';
import { ScoreBadge } from '../components/Stars';
import { Alert, EmptyState, Loading } from '../components/Feedback';
import { PageBand } from '../components/wind/WindArt';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function ProfessorPage() {
  const { professorId } = useParams();
  const { t, pick } = useLanguage();
  const { isVerifiedUser } = useAuth();
  const [page, setPage] = useState({ loading: true, professor: null, catalog: null, failed: false });
  const [reviews, setReviews] = useState(null);
  const [courseFilter, setCourseFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  useDocumentTitle(page.professor?.name);

  useEffect(() => {
    let active = true;
    setPage({ loading: true, professor: null, catalog: null, failed: false });
    Promise.all([getProfessor(professorId), getCatalog()])
      .then(([professor, catalog]) => active && setPage({ loading: false, professor, catalog, failed: false }))
      .catch(() => active && setPage({ loading: false, professor: null, catalog: null, failed: true }));
    return () => {
      active = false;
    };
  }, [professorId]);

  useEffect(() => {
    if (!isVerifiedUser) {
      setReviews(null);
      return undefined;
    }
    let active = true;
    getApprovedReviewsFor('professorId', professorId)
      .then((list) => active && setReviews(list))
      .catch(() => active && setReviews([]));
    return () => {
      active = false;
    };
  }, [professorId, isVerifiedUser]);

  const visibleReviews = useMemo(() => {
    if (!reviews) return [];
    const filtered = courseFilter ? reviews.filter((r) => r.courseId === courseFilter) : reviews;
    return sortReviews(filtered, sortBy);
  }, [reviews, courseFilter, sortBy]);

  if (page.loading) return <Loading />;
  if (page.failed) return <Alert type="error">{t('common.loadError')}</Alert>;
  if (!page.professor) {
    return (
      <EmptyState title={t('professor.notFound')}>
        <Link to="/browse" className="btn btn-primary">{t('nav.browse')}</Link>
      </EmptyState>
    );
  }

  const { professor, catalog } = page;
  const stats = getStats(professor);
  const dept = findDepartment(professor.departmentId);
  const courses = catalog.courses.filter((c) => (c.professorIds || []).includes(professor.id));

  return (
    <div className="stack-lg">
      <PageBand tone="rose" departmentId={dept.id}>
        <nav className="breadcrumb small" aria-label="breadcrumb">
          <Link to="/browse">{t('nav.browse')}</Link> › <Link to="/browse?tab=professors">{t('browse.professors')}</Link> ›{' '}
          <span>{professor.name}</span>
        </nav>

        <header className="profile-head">
          <div className="avatar avatar-lg" aria-hidden="true"><span>{initials(professor.name)}</span></div>
          <div className="profile-title">
            <h1>
              {professor.name} {professor.nameZh && <span className="muted">{professor.nameZh}</span>}
            </h1>
            <p className="muted">
              {professor.title ? `${professor.title} · ` : ''}
              <Link to={`/browse?dept=${dept.id}`}>{pick(dept.name)}</Link>
            </p>
            {professor.isDemo && <span className="badge badge-demo">{t('common.demoProfile')}</span>}
          </div>
          <Link to={`/write?professor=${professor.id}`} className="btn btn-primary">{t('professor.write')}</Link>
        </header>
      </PageBand>

      <div className="grid sidebar">
        <div className="stack">
          <RatingSummary stats={stats} />
          {stats.topTags.length > 0 && (
            <section className="card">
              <h2 className="h3">{t('professor.commonTags')}</h2>
              <TagList tags={stats.topTags} showCounts />
            </section>
          )}
        </div>

        <section className="card">
          <h2 className="h3">{t('professor.courses')}</h2>
          {courses.length === 0 && <p className="muted">{t('professor.noCourses')}</p>}
          <ul className="link-list">
            {courses.map((course) => {
              const perProf = course.statsByProfessor?.[professor.id];
              return (
                <li key={course.id}>
                  <Link to={`/courses/${course.id}`}>
                    <span>
                      <strong>{course.code}</strong> {course.name}
                    </span>
                    <span className="row small">
                      {perProf ? t('card.reviews', { n: perProf.count }) : t('card.reviews', { n: 0 })}
                      <ScoreBadge value={perProf?.overall || 0} count={perProf?.count || 0} size="sm" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <Disclaimer compact />

      <section className="stack">
        <div className="section-head">
          <h2>{t('professor.reviews', { n: stats.count })}</h2>
          {reviews && reviews.length > 0 && (
            <div className="row wrap">
              <select aria-label={t('professor.filterCourse')} value={courseFilter} onChange={(e) => setCourseFilter(e.target.value)}>
                <option value="">{t('professor.allCourses')}</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.code}</option>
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
            <Link to={`/write?professor=${professor.id}`} className="btn btn-primary">{t('professor.beFirst')}</Link>
          </EmptyState>
        )}
        {visibleReviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            course={catalog.courseMap[review.courseId]}
            showProfessor={false}
          />
        ))}
      </section>
    </div>
  );
}
