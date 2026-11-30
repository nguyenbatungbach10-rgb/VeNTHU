// Used in lists: a professor's name, and a course with its score.
// Owner: Quang
import { Link } from 'react-router-dom';
import { COURSE_LANGUAGES, findDepartment } from '../data/constants';
import { useLanguage } from '../i18n/LanguageContext';
import { getStats } from '../services/stats';
import { ScoreBadge } from './Stars';
import { Cloth } from './wind/WindArt';

// Just a name, never a score. It opens the courses this professor teaches.
export function ProfessorCard({ professor, courseCount }) {
  const { t, pick } = useLanguage();
  const dept = findDepartment(professor.departmentId);

  return (
    <Link to={`/browse?q=${encodeURIComponent(professor.name)}`} className="card prof-card">
      <div className="prof-card-title">
        <h3>{professor.name}</h3>
        <p className="small">
          {professor.title ? `${professor.title} · ` : ''}
          {pick(dept.name)}
        </p>
      </div>
      <div className="card-facts small">
        <span>{t('card.courses', { n: courseCount })}</span>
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
