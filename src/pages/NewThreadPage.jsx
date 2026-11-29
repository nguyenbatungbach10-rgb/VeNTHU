// Ask the community for course advice. Only signed-in accounts with a verified email get here (RequireAuth).
// Owner: Tung Bach
import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { DEPARTMENTS } from '../data/constants';
import {
  FORUM_BODY_MAX,
  FORUM_BODY_MIN,
  FORUM_MAX_COURSES,
  FORUM_POST_GAP_SECONDS,
  FORUM_TITLE_MAX,
  FORUM_TITLE_MIN,
  NICKNAME_MAX,
  NICKNAME_MIN,
} from '../config';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getCatalog } from '../services/catalogService';
import { charCount, findContentProblems } from '../services/reviewService';
import { createThread, savedNickname, validateThread } from '../services/forumService';
import Icon from '../components/Icon';
import { Alert, Loading } from '../components/Feedback';
import { PageBand } from '../components/wind/WindArt';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function NewThreadPage() {
  const { t, pick } = useLanguage();
  useDocumentTitle(t('forum.askTitle'));
  const { user } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [catalog, setCatalog] = useState(null);
  const [form, setForm] = useState(() => ({
    title: '',
    body: '',
    departmentId: '',
    courseIds: [],
    nickname: savedNickname(user?.uid),
    agreed: false,
  }));
  const [errors, setErrors] = useState([]);
  const [insults, setInsults] = useState([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    getCatalog()
      .then((data) => {
        if (!active) return;
        setCatalog(data);
        const course = data.courseMap[params.get('course')];
        if (course) setForm((f) => ({ ...f, courseIds: [course.id], departmentId: course.departmentId }));
      })
      .catch(() => active && setCatalog({ courses: [], courseMap: {} }));
    return () => {
      active = false;
    };
  }, [params]);

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setInsults([]);
  }

  function addCourse(id) {
    if (!id) return;
    setForm((f) => (f.courseIds.includes(id) || f.courseIds.length >= FORUM_MAX_COURSES ? f : { ...f, courseIds: [...f.courseIds, id] }));
  }

  function removeCourse(id) {
    setForm((f) => ({ ...f, courseIds: f.courseIds.filter((c) => c !== id) }));
  }

  async function submit(allowInsults) {
    setInsults([]);
    const problems = validateThread(form);
    if (problems.length) return setErrors(problems);
    const content = findContentProblems(`${form.title}\n${form.body}`);
    if (content.privateInfo) return setErrors(['write.errPrivateInfo']);
    if (content.insults.length && !allowInsults) {
      setErrors([]);
      return setInsults(content.insults);
    }
    setErrors([]);
    setBusy(true);
    try {
      const id = await createThread(user.uid, form);
      navigate(`/forum/${id}`);
    } catch (err) {
      setErrors([err?.code === 'venthu/too-fast' ? 'forum.errTooFast' : err?.code === 'permission-denied' ? 'forum.errDenied' : 'write.errGeneric']);
      setBusy(false);
    }
    return undefined;
  }

  if (!catalog) return <Loading />;

  const vars = {
    min: FORUM_TITLE_MIN,
    max: FORUM_TITLE_MAX,
    bmin: FORUM_BODY_MIN,
    bmax: FORUM_BODY_MAX,
    nmin: NICKNAME_MIN,
    nmax: NICKNAME_MAX,
    n: FORUM_MAX_COURSES,
    s: FORUM_POST_GAP_SECONDS,
  };

  return (
    <div className="write-page">
      <PageBand tone="gold" kite="fish">
        <nav className="breadcrumb small" aria-label="breadcrumb">
          <Link to="/forum">{t('nav.forum')}</Link> › <span>{t('forum.ask')}</span>
        </nav>
        <header className="page-head">
          <h1>{t('forum.askTitle')}</h1>
          <p className="muted">{t('forum.askSubtitle')}</p>
        </header>
      </PageBand>

      <form
        className="card stack"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          submit(false);
        }}
      >
        <label className="field">
          <span>{t('forum.titleLabel')}</span>
          <input type="text" value={form.title} maxLength={FORUM_TITLE_MAX + 20} onChange={(e) => set('title', e.target.value)} placeholder={t('forum.titlePlaceholder')} />
          <small className="muted">{t('forum.count', { n: charCount(form.title.trim()), max: FORUM_TITLE_MAX })}</small>
        </label>

        <div className="field">
          <label htmlFor="thread-body" className="field-label">{t('forum.bodyLabel')}</label>
          <ul className="muted small prompt-list">
            <li>{t('forum.prompt1')}</li>
            <li>{t('forum.prompt2')}</li>
            <li>{t('forum.prompt3')}</li>
          </ul>
          <textarea id="thread-body" rows={7} value={form.body} maxLength={FORUM_BODY_MAX + 50} onChange={(e) => set('body', e.target.value)} />
          <small className="muted">{t('forum.count', { n: charCount(form.body.trim()), max: FORUM_BODY_MAX })}</small>
        </div>

        <div className="grid two">
          <label className="field">
            <span>{t('forum.deptLabel')}</span>
            <select value={form.departmentId} onChange={(e) => set('departmentId', e.target.value)}>
              <option value="">{t('forum.noDept')}</option>
              {DEPARTMENTS.map((d) => (
                <option key={d.id} value={d.id}>{pick(d.name)}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>{t('forum.coursesLabel', { n: FORUM_MAX_COURSES })}</span>
            <select value="" onChange={(e) => addCourse(e.target.value)} disabled={form.courseIds.length >= FORUM_MAX_COURSES}>
              <option value="">{t('forum.addCourse')}</option>
              {catalog.courses
                .filter((c) => !form.courseIds.includes(c.id))
                .map((c) => (
                  <option key={c.id} value={c.id}>{c.code} · {c.name}</option>
                ))}
            </select>
          </label>
        </div>
        {form.courseIds.length > 0 && (
          <div className="tag-picker">
            {form.courseIds.map((id) => (
              <button key={id} type="button" className="chip chip-course chip-button" onClick={() => removeCourse(id)} aria-label={t('forum.removeCourse', { code: catalog.courseMap[id]?.code || id })}>
                {catalog.courseMap[id]?.code || id} <Icon name="close" />
              </button>
            ))}
          </div>
        )}

        <label className="field">
          <span>{t('forum.nickname')}</span>
          <input type="text" value={form.nickname} maxLength={NICKNAME_MAX} onChange={(e) => set('nickname', e.target.value)} />
          <small className="muted">{t('forum.nicknameHint')}</small>
        </label>

        <label className="checkbox">
          <input type="checkbox" checked={form.agreed} onChange={(e) => set('agreed', e.target.checked)} />
          <span>
            {t('forum.agree')} <Link to="/rules">{t('nav.rules')}</Link>
          </span>
        </label>

        {errors.length > 0 && (
          <Alert type="error">
            <strong>{t('write.fixThese')}</strong>
            <ul>{errors.map((key) => <li key={key}>{t(key, vars)}</li>)}</ul>
          </Alert>
        )}
        {insults.length > 0 && (
          <Alert type="warning">
            <p>{t('write.insultWarning', { words: insults.join(', ') })}</p>
            <div className="row wrap">
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setInsults([])}>{t('write.editIt')}</button>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => submit(true)} disabled={busy}>{t('write.submitAnyway')}</button>
            </div>
          </Alert>
        )}

        <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={busy}>
          {busy ? t('common.pleaseWait') : t('forum.post')}
        </button>
      </form>
    </div>
  );
}
