// Search and filter courses, or find a professor's name to see their courses. All filtering happens in the browser,
// which is fast and free for a few hundred professors/courses.
// Owner: Quang
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { COURSE_LANGUAGES, DEPARTMENTS, findDepartment } from '../data/constants';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getCatalog, matchesSearch } from '../services/catalogService';
import { getStats, hasEnoughReviews } from '../services/stats';
import { CourseCard, ProfessorCard } from '../components/ItemCards';
import { Alert, EmptyState, Loading } from '../components/Feedback';
import { PageBand } from '../components/wind/WindArt';
import useDocumentTitle from '../hooks/useDocumentTitle';

function passesDifficulty(stats, level) {
  if (!level) return true;
  if (!hasEnoughReviews(stats)) return false;
  if (level === 'easy') return stats.difficulty <= 2.5;
  if (level === 'medium') return stats.difficulty > 2.5 && stats.difficulty <= 3.5;
  return stats.difficulty > 3.5; // 'hard'
}

function passesRating(stats, minRating) {
  if (!minRating) return true;
  return hasEnoughReviews(stats) && stats.overall >= Number(minRating);
}

function sortItems(items, sort, nameOf) {
  const unratedLast = (a, b, compare) => {
    const sa = getStats(a);
    const sb = getStats(b);
    const shownA = hasEnoughReviews(sa);
    const shownB = hasEnoughReviews(sb);
    if (!shownA && !shownB) return nameOf(a).localeCompare(nameOf(b));
    if (!shownA) return 1;
    if (!shownB) return -1;
    return compare(sa, sb);
  };
  const list = [...items];
  if (sort === 'rating') list.sort((a, b) => unratedLast(a, b, (sa, sb) => sb.overall - sa.overall));
  if (sort === 'reviews') list.sort((a, b) => getStats(b).count - getStats(a).count);
  if (sort === 'easiest') list.sort((a, b) => unratedLast(a, b, (sa, sb) => sa.difficulty - sb.difficulty));
  if (sort === 'name') list.sort((a, b) => nameOf(a).localeCompare(nameOf(b)));
  return list;
}

export default function BrowsePage() {
  const { t, pick } = useLanguage();
  useDocumentTitle(t('nav.browse'));
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'professors' ? 'professors' : 'courses';
  const search = params.get('q') || '';
  const dept = params.get('dept') || '';
  const { profile } = useAuth();
  // The department filter starts on the student's own department (from their optional profile),
  // unless the link already says what to show. autoDept is true while it was set that way:
  // searching then looks in every department, so the filter never hides what they search for.
  const [autoDept, setAutoDept] = useState(false);
  const startedWithProfile = useRef(false);

  const [difficulty, setDifficulty] = useState('');
  const [minRating, setMinRating] = useState('');
  const [language, setLanguage] = useState('');
  const [sort, setSort] = useState('rating');
  const [catalog, setCatalog] = useState(null);
  const [errorKey, setErrorKey] = useState('');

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
    if (startedWithProfile.current || !profile?.departmentId) return;
    startedWithProfile.current = true;
    if (params.has('dept') || params.get('q')) return;
    const next = new URLSearchParams(params);
    next.set('dept', profile.departmentId);
    setParams(next, { replace: true });
    setAutoDept(true);
  }, [profile, params, setParams]);

  // Keep tab, search and department in the address bar so results can be shared.
  function updateParam(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key === 'dept' || (key === 'q' && value && autoDept)) {
      if (key === 'q') next.delete('dept');
      setAutoDept(false);
    }
    setParams(next, { replace: true });
  }

  function resetFilters() {
    setAutoDept(false);
    setDifficulty('');
    setMinRating('');
    setLanguage('');
    setSort('rating');
    const next = new URLSearchParams();
    if (tab === 'professors') next.set('tab', 'professors');
    setParams(next, { replace: true });
  }

  const results = useMemo(() => {
    if (!catalog) return [];
    if (tab === 'professors') {
      const filtered = catalog.professors.filter((p) => {
        const taught = catalog.courses.filter((c) => (c.professorIds || []).includes(p.id));
        const deptInfo = findDepartment(p.departmentId);
        const searchable = [
          p.name,
          p.nameZh,
          deptInfo.name.en,
          deptInfo.name.zh,
          ...taught.flatMap((c) => [c.code, c.name, c.nameZh]),
        ];
        return (
          (!dept || p.departmentId === dept)
          && matchesSearch(searchable, search)
        );
      });
      return filtered; // the catalog is already sorted by name
    }

    const filtered = catalog.courses.filter((c) => {
      const s = getStats(c);
      const deptInfo = findDepartment(c.departmentId);
      const teachers = (c.professorIds || []).map((id) => catalog.professorMap[id]?.name);
      const searchable = [c.code, c.name, c.nameZh, deptInfo.name.en, deptInfo.name.zh, ...teachers];
      return (
        (!dept || c.departmentId === dept)
        && (!language || c.language === language)
        && passesDifficulty(s, difficulty)
        && passesRating(s, minRating)
        && matchesSearch(searchable, search)
      );
    });
    return sortItems(filtered, sort, (c) => c.code);
  }, [catalog, tab, search, dept, difficulty, minRating, language, sort]);

  const courseCountFor = (professorId) =>
    catalog.courses.filter((c) => (c.professorIds || []).includes(professorId)).length;

  return (
    <div className="stack-lg">
      <PageBand tone="rose" kite="swallow">
        <header className="page-head">
          <h1>{t('browse.title')}</h1>
          <p className="muted">{t('browse.subtitle')}</p>
        </header>
      </PageBand>

      <div className="tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'courses'}
          className={tab === 'courses' ? 'active' : ''}
          onClick={() => updateParam('tab', '')}
        >
          {t('browse.courses')}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'professors'}
          className={tab === 'professors' ? 'active' : ''}
          onClick={() => updateParam('tab', 'professors')}
        >
          {t('browse.professors')}
        </button>
      </div>

      <div className="card filters">
        <label className="field grow">
          <span>{t('browse.search')}</span>
          <input
            type="search"
            value={search}
            onChange={(e) => updateParam('q', e.target.value)}
            placeholder={tab === 'professors' ? t('browse.searchProfessors') : t('browse.searchCourses')}
          />
        </label>
        <label className="field">
          <span>{t('browse.department')}</span>
          <select value={dept} onChange={(e) => updateParam('dept', e.target.value)}>
            <option value="">{t('browse.all')}</option>
            {DEPARTMENTS.map((d) => (
              <option key={d.id} value={d.id}>{pick(d.name)}</option>
            ))}
          </select>
        </label>
        {tab === 'courses' && (
          <>
            <label className="field">
              <span>{t('browse.difficulty')}</span>
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option value="">{t('browse.any')}</option>
                <option value="easy">{t('browse.easy')}</option>
                <option value="medium">{t('browse.medium')}</option>
                <option value="hard">{t('browse.hard')}</option>
              </select>
            </label>
            <label className="field">
              <span>{t('browse.rating')}</span>
              <select value={minRating} onChange={(e) => setMinRating(e.target.value)}>
                <option value="">{t('browse.any')}</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
              </select>
            </label>
            <label className="field">
              <span>{t('browse.language')}</span>
              <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                <option value="">{t('browse.any')}</option>
                {Object.entries(COURSE_LANGUAGES).map(([id, labels]) => (
                  <option key={id} value={id}>{pick(labels)}</option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>{t('browse.sort')}</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="rating">{t('browse.sortRating')}</option>
                <option value="reviews">{t('browse.sortReviews')}</option>
                <option value="easiest">{t('browse.sortEasiest')}</option>
                <option value="name">{t('browse.sortName')}</option>
              </select>
            </label>
          </>
        )}
      </div>

      {autoDept && dept === profile?.departmentId && (
        <p className="my-dept small">
          {t('browse.myDept', { dept: pick(findDepartment(dept).name) })}{' '}
          <button type="button" className="link-button small" onClick={() => updateParam('dept', '')}>
            {t('browse.showAllDepts')}
          </button>
        </p>
      )}

      {errorKey && <Alert type="error">{t(errorKey)}</Alert>}
      {!catalog && !errorKey && <Loading />}

      {catalog && (
        <>
          <div className="row between">
            <p className="muted small">{t('browse.resultCount', { n: results.length })}</p>
            <button type="button" className="link-button small" onClick={resetFilters}>{t('browse.reset')}</button>
          </div>
          {results.length === 0 ? (
            <EmptyState title={t('browse.noResults')}>
              <p className="muted">{t('browse.noResultsHint')}</p>
            </EmptyState>
          ) : (
            <div className={tab === 'professors' ? 'grid two' : 'course-list'}>
              {/* Rows slide to their new place when the filters or the order change. */}
              <AnimatePresence initial={false} mode="popLayout">
                {results.map((item) => (
                  <motion.div
                    key={item.id}
                    layout="position"
                    className="result"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 40, transition: { duration: 0.14 } }}
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                  >
                    {tab === 'professors'
                      ? <ProfessorCard professor={item} courseCount={courseCountFor(item.id)} />
                      : <CourseCard course={item} />}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </>
      )}
    </div>
  );
}
