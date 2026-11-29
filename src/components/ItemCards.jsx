// Cards used in lists: one for a professor, one for a course.
// Owner: Quang
import { Link } from 'react-router-dom';
import { COURSE_LANGUAGES, findDepartment } from '../data/constants';
import { useLanguage } from '../i18n/LanguageContext';
import { getStats } from '../services/stats';
import { ScoreBadge } from './Stars';
import TagList from './TagList';

export function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export function ProfessorCard({ professor, courseCount }) {
  const { t, pick } = useLanguage();
  const s = getStats(professor);
  const dept = findDepartment(professor.departmentId);

  return (
    <Link to={`/professors/${professor.id}`} className="card item-card">
      <div className="item-card-top">
        <div className="avatar" aria-hidden="true">{initials(professor.name)}</div>
        <div className="item-card-title">
          <h3>{professor.name}</h3>
          <p className="muted small">
            {professor.title ? `${professor.title} · ` : ''}
            {pick(dept.name)}
          </p>
        </div>
        <ScoreBadge value={s.overall} count={s.count} />
      </div>
      <div className="item-card-meta small">
        <span>{t('card.reviews', { n: s.count })}</span>
        {s.count > 0 && <span>{t('card.difficulty', { d: s.difficulty.toFixed(1) })}</span>}
        {s.count > 0 && <span>{t('card.takeAgain', { p: s.wouldTakeAgainPct })}</span>}
        {typeof courseCount === 'number' && <span>{t('card.courses', { n: courseCount })}</span>}
      </div>
      <TagList tags={s.topTags.slice(0, 3)} />
      {professor.isDemo && <span className="badge badge-demo">{t('common.demo')}</span>}
    </Link>
  );
}

export function CourseCard({ course }) {
  const { t, pick } = useLanguage();
  const s = getStats(course);
  const dept = findDepartment(course.departmentId);
  const language = COURSE_LANGUAGES[course.language];

  return (
    <Link to={`/courses/${course.id}`} className="card item-card">
      <div className="item-card-top">
        <div className="course-code" aria-hidden="true">{course.code}</div>
        <div className="item-card-title">
          <h3>{course.name}</h3>
          <p className="muted small">
            {course.nameZh ? `${course.nameZh} · ` : ''}
            {pick(dept.name)}
          </p>
        </div>
        <ScoreBadge value={s.overall} count={s.count} />
      </div>
      <div className="item-card-meta small">
        <span>{t('card.credits', { n: course.credits })}</span>
        {language && <span>🗣️ {pick(language)}</span>}
        <span>{t('card.reviews', { n: s.count })}</span>
        {s.count > 0 && <span>{t('card.difficulty', { d: s.difficulty.toFixed(1) })}</span>}
        {s.count > 0 && <span>{t('card.hours', { h: s.hours })}</span>}
      </div>
      {course.isDemo && <span className="badge badge-demo">{t('common.demo')}</span>}
    </Link>
  );
}
