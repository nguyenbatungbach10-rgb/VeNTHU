// The review form. Only verified NTHU accounts get here (see RequireAuth in App.jsx).
// Owner: Tung Bach
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { GRADES, TAGS, recentSemesters, semesterLabel } from '../data/constants';
import { MAX_COMMENT_LENGTH, MAX_HOURS_PER_WEEK, MAX_TAGS, MIN_COMMENT_LENGTH } from '../config';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getCatalog } from '../services/catalogService';
import { charCount, findContentProblems, hasReviewedCourse, submitReview, validateReview } from '../services/reviewService';
import RatingInput from '../components/RatingInput';
import CoursePicker from '../components/CoursePicker';
import Icon from '../components/Icon';
import { Alert, EmptyState, Loading } from '../components/Feedback';
import { PageBand } from '../components/wind/WindArt';
import useDocumentTitle from '../hooks/useDocumentTitle';

const EMPTY_FORM = {
  courseId: '',
  professorId: '',
  semester: '',
  overall: 0,
  difficulty: 0,
  clarity: 0,
  fairness: 0,
  hoursPerWeek: '',
  wouldTakeAgain: null,
  grade: '',
  tags: [],
  comment: '',
  agreed: false,
};

// A fresh, empty form every time the page is opened (e.g. from the menu right after sending a review).
export default function WriteReviewPage() {
  const { key } = useLocation();
  return <WriteReviewForm key={key} />;
}

function WriteReviewForm() {
  const { t, pick, lang } = useLanguage();
  useDocumentTitle(t('nav.write'));
  const { user } = useAuth();
  const [params] = useSearchParams();
  const errorBoxRef = useRef(null);

  const [catalog, setCatalog] = useState(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [alreadyReviewed, setAlreadyReviewed] = useState(false);
  const [errors, setErrors] = useState([]);
  const [insultWarning, setInsultWarning] = useState([]);
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const semesters = useMemo(() => recentSemesters(), []);

  // Load courses and professors, then pre-fill from the link (?course=... or ?professor=...).
  useEffect(() => {
    let active = true;
    getCatalog()
      .then((data) => {
        if (!active) return;
        setCatalog(data);
        let courseId = data.courseMap[params.get('course')] ? params.get('course') : '';
        let professorId = data.professorMap[params.get('professor')] ? params.get('professor') : '';
        if (courseId && !professorId && data.courseMap[courseId].professorIds?.length === 1) {
          [professorId] = data.courseMap[courseId].professorIds;
        }
        if (professorId && !courseId) {
          const taught = data.courses.filter((c) => (c.professorIds || []).includes(professorId));
          if (taught.length === 1) courseId = taught[0].id;
        }
        if (courseId && professorId && !(data.courseMap[courseId].professorIds || []).includes(professorId)) {
          professorId = '';
        }
        setForm((f) => ({ ...f, courseId, professorId }));
      })
      .catch(() => active && setLoadFailed(true));
    return () => {
      active = false;
    };
  }, [params]);

  // One review per student per course: check as soon as a course is picked.
  useEffect(() => {
    if (!form.courseId || !user) {
      setAlreadyReviewed(false);
      return undefined;
    }
    let active = true;
    hasReviewedCourse(user.uid, form.courseId)
      .then((done) => active && setAlreadyReviewed(done))
      .catch(() => active && setAlreadyReviewed(false));
    return () => {
      active = false;
    };
  }, [form.courseId, user]);

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setInsultWarning([]);
  }

  function chooseCourse(courseId) {
    const teachers = catalog.courseMap[courseId]?.professorIds || [];
    setForm((f) => ({
      ...f,
      courseId,
      professorId: teachers.includes(f.professorId) ? f.professorId : teachers.length === 1 ? teachers[0] : '',
    }));
  }

  function toggleTag(id) {
    setForm((f) => {
      if (f.tags.includes(id)) return { ...f, tags: f.tags.filter((tag) => tag !== id) };
      if (f.tags.length >= MAX_TAGS) return f;
      return { ...f, tags: [...f.tags, id] };
    });
  }

  function showErrors(list) {
    setErrors(list);
    if (list.length) setTimeout(() => errorBoxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 0);
  }

  async function save() {
    setBusy(true);
    try {
      await submitReview(user.uid, form);
      setSubmitted(true);
      window.scrollTo(0, 0);
    } catch (err) {
      showErrors([err?.code === 'permission-denied' ? 'write.errDenied' : 'write.errGeneric']);
    } finally {
      setBusy(false);
    }
  }

  // allowInsults = true when the student saw the warning and chose "Submit anyway".
  function checkAndSave(allowInsults) {
    setInsultWarning([]);
    const problems = validateReview(form);
    if (problems.length) return showErrors(problems);
    const content = findContentProblems(form.comment);
    if (content.privateInfo) return showErrors(['write.errPrivateInfo']);
    if (content.insults.length && !allowInsults) {
      setErrors([]);
      setInsultWarning(content.insults);
      return undefined;
    }
    showErrors([]);
    return save();
  }

  function handleSubmit(event) {
    event.preventDefault();
    checkAndSave(false);
  }

  if (loadFailed) return <Alert type="error">{t('common.loadError')}</Alert>;
  if (!catalog) return <Loading />;

  if (submitted) {
    const course = catalog.courseMap[form.courseId];
    return (
      <EmptyState title={t('write.thanksTitle')}>
        <p className="muted">{t('write.thanksText')}</p>
        <div className="row wrap center">
          {course && <Link to={`/courses/${course.id}`} className="btn btn-primary">{t('write.backToCourse', { code: course.code })}</Link>}
          <Link to="/account" className="btn btn-ghost">{t('account.myReviews')}</Link>
        </div>
      </EmptyState>
    );
  }

  const course = catalog.courseMap[form.courseId];
  const teachers = (course?.professorIds || []).map((id) => catalog.professorMap[id]).filter(Boolean);
  const length = charCount(form.comment.trim());
  // Coming from a professor's page: list the courses they teach first.
  const pickerCourses = form.professorId && !form.courseId
    ? [
      ...catalog.courses.filter((c) => (c.professorIds || []).includes(form.professorId)),
      ...catalog.courses.filter((c) => !(c.professorIds || []).includes(form.professorId)),
    ]
    : catalog.courses;

  return (
    <div className="write-page">
      <PageBand tone="sky" kite="flute">
        <header className="page-head">
          <h1>{t('write.title')}</h1>
          <p className="muted">{t('write.subtitle')}</p>
        </header>
      </PageBand>

      <Alert type="info">
        {t('write.rulesReminder')} <Link to="/rules" target="_blank">{t('nav.rules')}</Link>
      </Alert>

      <form className="stack-lg" onSubmit={handleSubmit} noValidate>
        <section className="card stack">
          <h2 className="h3">1. {t('write.stepWhat')}</h2>
          <div className="field">
            <label className="field-label" htmlFor="write-course">{t('write.course')}</label>
            <CoursePicker
              id="write-course"
              courses={pickerCourses}
              professorMap={catalog.professorMap}
              value={form.courseId}
              onChange={chooseCourse}
            />
          </div>
          <label className="field">
            <span>{t('write.professor')}</span>
            <select value={form.professorId} onChange={(e) => set('professorId', e.target.value)} disabled={!course} required>
              <option value="">{course ? t('write.chooseProfessor') : t('write.chooseCourseFirst')}</option>
              {teachers.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>{t('write.semester')}</span>
            <select value={form.semester} onChange={(e) => set('semester', e.target.value)} required>
              <option value="">{t('write.chooseSemester')}</option>
              {semesters.map((id) => (
                <option key={id} value={id}>{semesterLabel(id, lang)}</option>
              ))}
            </select>
          </label>
          {alreadyReviewed && (
            <Alert type="warning">
              {t('write.already')} <Link to="/account">{t('write.alreadyLink')}</Link>
            </Alert>
          )}
        </section>

        <section className="card stack">
          <h2 className="h3">2. {t('write.stepRatings')}</h2>
          <RatingInput name="overall" label={t('write.overall')} value={form.overall} onChange={(n) => set('overall', n)} lowLabel={t('write.scaleBad')} highLabel={t('write.scaleGreat')} />
          <RatingInput name="difficulty" label={t('stats.difficulty')} value={form.difficulty} onChange={(n) => set('difficulty', n)} lowLabel={t('write.scaleEasy')} highLabel={t('write.scaleHard')} />
          <RatingInput name="clarity" label={t('stats.clarity')} value={form.clarity} onChange={(n) => set('clarity', n)} lowLabel={t('write.scaleConfusing')} highLabel={t('write.scaleClear')} />
          <RatingInput name="fairness" label={t('stats.fairness')} value={form.fairness} onChange={(n) => set('fairness', n)} lowLabel={t('write.scaleUnfair')} highLabel={t('write.scaleFair')} />

          <div className="grid two">
            <label className="field">
              <span>{t('write.hours')}</span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={MAX_HOURS_PER_WEEK}
                step={1}
                value={form.hoursPerWeek}
                onChange={(e) => set('hoursPerWeek', e.target.value)}
              />
              <small className="muted">{t('write.hoursHint')}</small>
            </label>
            <label className="field">
              <span>{t('write.grade')}</span>
              <select value={form.grade} onChange={(e) => set('grade', e.target.value)}>
                {GRADES.map((g) => (
                  <option key={g || 'none'} value={g}>
                    {g === '' ? t('write.gradeNone') : g === 'W' ? t('grade.W') : g === 'P' ? t('grade.P') : g}
                  </option>
                ))}
              </select>
              <small className="muted">{t('write.gradeHint')}</small>
            </label>
          </div>

          <fieldset className="field">
            <legend>{t('write.takeAgain')}</legend>
            <div className="row">
              <button type="button" className={`btn toggle ${form.wouldTakeAgain === true ? 'active' : ''}`} aria-pressed={form.wouldTakeAgain === true} onClick={() => set('wouldTakeAgain', true)}>
                {t('common.yes')}
              </button>
              <button type="button" className={`btn toggle ${form.wouldTakeAgain === false ? 'active' : ''}`} aria-pressed={form.wouldTakeAgain === false} onClick={() => set('wouldTakeAgain', false)}>
                {t('common.no')}
              </button>
            </div>
          </fieldset>
        </section>

        <section className="card stack">
          <h2 className="h3">3. {t('write.stepTags')}</h2>
          <p className="muted small">{t('write.tagsHint', { n: MAX_TAGS })}</p>
          <div className="tag-picker">
            {Object.entries(TAGS).map(([id, info]) => {
              const selected = form.tags.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  className={`chip chip-${info.tone} chip-button ${selected ? 'selected' : ''}`}
                  aria-pressed={selected}
                  onClick={() => toggleTag(id)}
                  disabled={!selected && form.tags.length >= MAX_TAGS}
                >
                  {selected && <Icon name="check" />}
                  {pick(info)}
                </button>
              );
            })}
          </div>
        </section>

        <section className="card stack">
          <h2 className="h3">4. {t('write.stepComment')}</h2>
          <ul className="muted small prompt-list">
            <li>{t('write.prompt1')}</li>
            <li>{t('write.prompt2')}</li>
            <li>{t('write.prompt3')}</li>
          </ul>
          <label className="field">
            <span className="sr-only">{t('write.comment')}</span>
            <textarea
              rows={7}
              value={form.comment}
              maxLength={MAX_COMMENT_LENGTH + 50}
              onChange={(e) => set('comment', e.target.value)}
              placeholder={t('write.commentPlaceholder')}
            />
            <small className={length < MIN_COMMENT_LENGTH || length > MAX_COMMENT_LENGTH ? 'error-text' : 'muted'}>
              {t('write.charCount', { n: length, min: MIN_COMMENT_LENGTH, max: MAX_COMMENT_LENGTH })}
            </small>
          </label>
          <label className="checkbox">
            <input type="checkbox" checked={form.agreed} onChange={(e) => set('agreed', e.target.checked)} />
            <span>{t('write.agree')}</span>
          </label>
        </section>

        <div ref={errorBoxRef}>
          {errors.length > 0 && (
            <Alert type="error">
              <strong>{t('write.fixThese')}</strong>
              <ul>{errors.map((key) => <li key={key}>{t(key, { min: MIN_COMMENT_LENGTH, max: MAX_COMMENT_LENGTH, n: MAX_TAGS })}</li>)}</ul>
            </Alert>
          )}
          {insultWarning.length > 0 && (
            <Alert type="warning">
              <p>{t('write.insultWarning', { words: insultWarning.join(', ') })}</p>
              <div className="row wrap">
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setInsultWarning([])}>
                  {t('write.editIt')}
                </button>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => checkAndSave(true)} disabled={busy}>
                  {t('write.submitAnyway')}
                </button>
              </div>
            </Alert>
          )}
        </div>

        <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={busy || alreadyReviewed}>
          {busy ? t('common.pleaseWait') : t('write.submit')}
        </button>
        <p className="muted small center">{t('write.afterSubmit')}</p>
      </form>
    </div>
  );
}
