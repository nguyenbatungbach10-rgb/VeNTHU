// One review. The author is never shown.
// Owner: Quang (the Report button inside is Tung Bach's ReportButton component)
import { Link } from 'react-router-dom';
import { semesterLabel } from '../data/constants';
import { useLanguage } from '../i18n/LanguageContext';
import { toDate } from '../services/catalogService';
import Stars, { scoreTone } from './Stars';
import TagList from './TagList';
import ReportButton from './ReportButton';

// `children` are extra buttons for the footer (the admin page uses this for Approve / Reject).
export default function ReviewCard({
  review,
  course,
  professor,
  showCourse = true,
  showProfessor = true,
  showReport = true,
  children,
}) {
  const { t, lang } = useLanguage();
  const date = toDate(review.createdAt);
  const locale = lang === 'zh' ? 'zh-TW' : 'en-US';
  const grade = review.grade === 'W' ? t('grade.W') : review.grade === 'P' ? t('grade.P') : review.grade;

  // An example written by the VENTHU team (data/exampleReviews.js), never about a professor.
  // Text only: labelled "Example" with a note. "With ratings" (countInStats, for a presentation):
  // shown with its ratings and no label, because one line at the top of every page then says that
  // the reviews include examples (Layout.jsx).
  if (review.isExample) {
    const rated = Boolean(review.countInStats);
    return (
      <article className={`card review-card ${rated ? 'review-example-rated' : 'review-example'}`}>
        {rated && (
          <span className={`review-score score-${scoreTone(review.overall)}`} aria-hidden="true"><span>{review.overall}</span></span>
        )}
        <header className="review-head">
          <div className="review-where">
            {showCourse && course && (
              <Link to={`/courses/${course.id}`} className="review-course">
                {course.code} · {course.name}
              </Link>
            )}
            <div className="muted small">
              {rated
                ? date && `${t('review.posted')} ${date.toLocaleDateString(locale)}`
                : <span className="badge badge-example">{t('review.exampleBadge')}</span>}
            </div>
          </div>
          {rated && <Stars value={review.overall} size="sm" />}
        </header>
        {rated && (
          <dl className="review-facts">
            <div>
              <dt>{t('stats.difficulty')}</dt>
              <dd>{review.difficulty}/5</dd>
            </div>
            <div>
              <dt>{t('stats.clarity')}</dt>
              <dd>{review.clarity}/5</dd>
            </div>
            <div>
              <dt>{t('stats.hoursPerWeek')}</dt>
              <dd>{t('stats.hoursValue', { h: review.hoursPerWeek })}</dd>
            </div>
            <div>
              <dt>{t('review.takeAgain')}</dt>
              <dd>{review.wouldTakeAgain ? t('common.yes') : t('common.no')}</dd>
            </div>
          </dl>
        )}
        <p className="review-comment">{review.comment}</p>
        <footer className="review-foot">
          {!rated && <span className="muted small">{t('review.exampleNote')}</span>}
          {showReport && <ReportButton reviewId={review.id} />}
          {children}
        </footer>
      </article>
    );
  }

  return (
    <article className="card review-card">
      <span className={`review-score score-${scoreTone(review.overall)}`} aria-hidden="true"><span>{review.overall}</span></span>
      <header className="review-head">
        <div className="review-where">
          {showCourse && course && (
            <Link to={`/courses/${course.id}`} className="review-course">
              {course.code} · {course.name}
            </Link>
          )}
          {showProfessor && professor && (
            <span className="review-prof">{professor.name}</span>
          )}
          <div className="muted small">
            {semesterLabel(review.semester, lang)}
            {date && ` · ${t('review.posted')} ${date.toLocaleDateString(locale)}`}
            {review.isDemo && <span className="badge badge-demo">{t('common.demo')}</span>}
          </div>
        </div>
        <Stars value={review.overall} size="sm" />
      </header>

      <dl className="review-facts">
        <div>
          <dt>{t('stats.difficulty')}</dt>
          <dd>{review.difficulty}/5</dd>
        </div>
        <div>
          <dt>{t('stats.clarity')}</dt>
          <dd>{review.clarity}/5</dd>
        </div>
        <div>
          <dt>{t('stats.hoursPerWeek')}</dt>
          <dd>{t('stats.hoursValue', { h: review.hoursPerWeek })}</dd>
        </div>
        <div>
          <dt>{t('review.takeAgain')}</dt>
          <dd>{review.wouldTakeAgain ? t('common.yes') : t('common.no')}</dd>
        </div>
        {grade && (
          <div>
            <dt>{t('review.grade')}</dt>
            <dd>{grade}</dd>
          </div>
        )}
      </dl>

      <TagList tags={review.tags} />
      <p className="review-comment">{review.comment}</p>

      <footer className="review-foot">
        <span className="muted small">{t('review.anonymous')}</span>
        {showReport && <ReportButton reviewId={review.id} />}
        {children}
      </footer>
    </article>
  );
}
