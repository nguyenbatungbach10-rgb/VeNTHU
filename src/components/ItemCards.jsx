// Cards used in lists: one for a professor, one for a course.
// Owner: Quang
import { Link } from 'react-router-dom';
import { COURSE_LANGUAGES, findDepartment } from '../data/constants';
import { useLanguage } from '../i18n/LanguageContext';
import { getStats } from '../services/stats';
import { ScoreBadge } from './Stars';
import TagList from './TagList';
import { Cloth, Kite } from './wind/WindArt';

export function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

// `featured` is the big pink version with a kite, used once on the home page.
export function ProfessorCard({ professor, courseCount, featured = false }) {
  const { t, pick } = useLanguage();
  const s = getStats(professor);
  const dept = findDepartment(professor.departmentId);

  return (
    <Link to={`/professors/${professor.id}`} className={`card prof-card ${featured ? 'featured' : ''}`}>
      <div className="prof-card-top">
        <div className="prof-card-title">
          <h3>{professor.name}</h3>
          <p className="small">
            {professor.title ? `${professor.title} · ` : ''}
            {pick(dept.name)}
          </p>
        </div>
        <ScoreBadge value={s.overall} count={s.count} />
      </div>
      {featured && <Kite kind="swallow" />}
      <TagList tags={s.topTags.slice(0, 3)} />
      <div className="card-facts small">
        <span>{t('card.reviews', { n: s.count })}</span>
        {s.count > 0 && <span>{t('card.difficulty', { d: s.difficulty.toFixed(1) })}</span>}
        {s.count > 0 && <span>{t('card.takeAgain', { p: s.wouldTakeAgainPct })}</span>}
        {typeof courseCount === 'number' && <span>{t('card.courses', { n: courseCount })}</span>}
        {professor.isDemo && <span className="badge badge-demo">{t('common.demo')}</span>}
      </div>
    </Link>
  );
}

// One line of a course list, like a row in a timetable. Put these inside <div className="course-list">.
export function CourseCard({ course }) {
  const { t, pick } = useLanguage();
  const s = getStats(course);
  const dept = findDepartment(course.departmentId);
  const language = COURSE_LANGUAGES[course.language];

  return (
    <Link to={`/courses/${course.id}`} className="course-row">
      <span className="course-code"><Cloth departmentId={dept.id} />{course.code}</span>
      <div className="course-row-title">
        <h3>
          {course.name} {course.nameZh && <span className="name-zh" lang="zh-Hant">{course.nameZh}</span>}
        </h3>
        <p className="muted small">
          {pick(dept.name)} · {t('card.credits', { n: course.credits })}
          {language && ` · ${pick(language)}`}
          {course.isDemo && <span className="badge badge-demo">{t('common.demo')}</span>}
        </p>
      </div>
      <div className="card-facts small">
        {s.count > 0 && <span>{t('card.hours', { h: s.hours })}</span>}
        {s.count > 0 && <span>{t('card.difficulty', { d: s.difficulty.toFixed(1) })}</span>}
        <span>{t('card.reviews', { n: s.count })}</span>
      </div>
      <ScoreBadge value={s.overall} count={s.count} />
    </Link>
  );
}
