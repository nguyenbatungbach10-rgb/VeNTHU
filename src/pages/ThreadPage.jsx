// One forum question with its answers. Everyone can read; verified accounts can answer;
// the person who asked can mark the best answer; moderators approve, reject and hide posts.
// A pending post is only shown to its author and to moderators.
// Owner: Tung Bach
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { findDepartment } from '../data/constants';
import { FORUM_POST_GAP_SECONDS, FORUM_REPLY_MAX, FORUM_REPLY_MIN, NICKNAME_MAX, NICKNAME_MIN } from '../config';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getCatalog } from '../services/catalogService';
import { findContentProblems } from '../services/reviewService';
import { forumAuthorInfo } from '../services/profileService';
import {
  createReply,
  deleteOwnReply,
  deleteOwnThread,
  getReplies,
  getThread,
  markBestAnswer,
  savedNickname,
  setReplyStatus,
  setThreadStatus,
  timeAgo,
  validateReply,
} from '../services/forumService';
import { getStats } from '../services/stats';
import AuthorTag from '../components/AuthorTag';
import { ReviewCount } from '../components/ItemCards';
import Icon from '../components/Icon';
import ReportButton from '../components/ReportButton';
import SignInPrompt from '../components/SignInPrompt';
import { ScoreBadge } from '../components/Stars';
import { Alert, EmptyState, Loading } from '../components/Feedback';
import useDocumentTitle from '../hooks/useDocumentTitle';

function StatusBadge({ status }) {
  const { t } = useLanguage();
  if (status === 'visible') return null;
  return (
    <span className={`badge ${status === 'pending' ? 'badge-open' : 'badge-closed'}`}>{t(`forum.status.${status}`)}</span>
  );
}

// Moderators only: approve or reject a pending post, hide or unhide the others.
// A post its author deleted can't be brought back.
function ModeratorButtons({ status, onChange }) {
  const { t } = useLanguage();
  if (status === 'deleted') return null;
  return (
    <>
      {status === 'pending' && (
        <button type="button" className="btn btn-success btn-sm" onClick={() => onChange('visible')}>{t('admin.approve')}</button>
      )}
      <button type="button" className="btn btn-danger btn-sm" onClick={() => onChange(status === 'hidden' ? 'visible' : 'hidden')}>
        {status === 'pending' ? t('admin.reject') : status === 'hidden' ? t('forum.unhide') : t('forum.hide')}
      </button>
    </>
  );
}

const canDelete = (status) => status === 'visible' || status === 'pending';

export default function ThreadPage() {
  const { threadId } = useParams();
  const { t, pick, lang } = useLanguage();
  const { user, loading, isVerifiedUser, isAdmin, profile } = useAuth();
  const navigate = useNavigate();
  const [thread, setThread] = useState(undefined); // undefined = loading, null = not found
  const [replies, setReplies] = useState([]);
  const [catalog, setCatalog] = useState(null);
  const [failed, setFailed] = useState(false);
  const [reply, setReply] = useState({ body: '', nickname: '' });
  const [errors, setErrors] = useState([]);
  const [insults, setInsults] = useState([]);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null); // 'thread' or a reply id
  useDocumentTitle(thread?.title);

  const load = useCallback(async () => {
    try {
      const [found, data] = await Promise.all([getThread(threadId), getCatalog()]);
      setCatalog(data);
      setThread(found);
      if (found) setReplies(await getReplies(threadId, { uid: user?.uid, includeHidden: isAdmin }));
    } catch {
      setFailed(true);
    }
  }, [threadId, isAdmin, user?.uid]);

  // Wait until we know who is signed in: only the author and moderators can open a pending question.
  useEffect(() => {
    if (!loading) load();
  }, [load, loading]);

  // Each account has its own nickname: the one in its profile, or else the one remembered in this browser.
  const profileNickname = profile?.nickname;
  useEffect(() => {
    setReply((r) => ({ ...r, nickname: savedNickname(user?.uid, { nickname: profileNickname }) }));
  }, [user?.uid, profileNickname]);

  async function run(action) {
    try {
      await action();
      await load();
    } catch {
      setErrors(['write.errGeneric']);
    }
  }

  async function sendReply(allowInsults) {
    setInsults([]);
    setSent(false);
    const problems = validateReply(reply);
    if (problems.length) return setErrors(problems);
    const content = findContentProblems(reply.body);
    if (content.privateInfo) return setErrors(['write.errPrivateInfo']);
    if (content.insults.length && !allowInsults) {
      setErrors([]);
      return setInsults(content.insults);
    }
    setErrors([]);
    setBusy(true);
    try {
      await createReply(user.uid, threadId, reply, forumAuthorInfo(profile));
      setReply((r) => ({ ...r, body: '' }));
      setSent(true);
      await load();
    } catch (err) {
      setErrors([err?.code === 'venthu/too-fast' ? 'forum.errTooFast' : err?.code === 'permission-denied' ? 'forum.errDenied' : 'write.errGeneric']);
    } finally {
      setBusy(false);
    }
    return undefined;
  }

  if (failed) return <Alert type="error">{t('common.loadError')}</Alert>;
  if (thread === undefined) return <Loading />;
  if (thread === null) {
    return (
      <EmptyState title={t('forum.notFound')}>
        <Link to="/forum" className="btn btn-primary">{t('nav.forum')}</Link>
      </EmptyState>
    );
  }

  const isAsker = user?.uid === thread.authorId;
  const dept = thread.departmentId ? findDepartment(thread.departmentId) : null;
  // Best answer first, then oldest to newest.
  const sorted = [...replies].sort((a, b) => (b.id === thread.acceptedReplyId) - (a.id === thread.acceptedReplyId));
  const vars = { min: FORUM_REPLY_MIN, max: FORUM_REPLY_MAX, nmin: NICKNAME_MIN, nmax: NICKNAME_MAX, s: FORUM_POST_GAP_SECONDS };

  return (
    <div className="stack-lg thread-page">
      <nav className="breadcrumb small" aria-label="breadcrumb">
        <Link to="/forum">{t('nav.forum')}</Link> › <span>{thread.title}</span>
      </nav>

      <article className="card stack">
        <header>
          <h1 className="thread-title">
            {thread.title} <StatusBadge status={thread.status} />
          </h1>
          <p className="muted small">
            {t('forum.askedBy', { name: thread.authorName, when: timeAgo(thread.createdAt, lang) })}
            <AuthorTag post={thread} />
            {dept && ` · ${pick(dept.name)}`}
            {thread.isDemo && <span className="badge badge-demo">{t('common.demo')}</span>}
          </p>
        </header>
        <p className="post-body">{thread.body}</p>

        {(thread.courseIds || []).length > 0 && (
          <div className="stack">
            <h2 className="h4">{t('forum.relatedCourses')}</h2>
            <div className="course-links">
              {thread.courseIds.map((id) => {
                const course = catalog?.courseMap[id];
                if (!course) return null;
                const s = getStats(course);
                return (
                  <Link key={id} to={`/courses/${id}`} className="course-link">
                    <ScoreBadge value={s.overall} count={s.count} size="sm" />
                    <span>
                      <strong>{course.code}</strong> {course.name}
                      <small className="muted"> · <ReviewCount count={s.count} /></small>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        <footer className="review-foot">
          <span className="muted small">{t('forum.answersCount', { n: replies.filter((r) => r.status === 'visible').length })}</span>
          <div className="row wrap">
            {!isAsker && <ReportButton threadId={thread.id} target="thread" />}
            {isAsker && canDelete(thread.status) && (
              <button
                type="button"
                className="link-button small danger"
                onClick={() => {
                  if (confirmDelete !== 'thread') return setConfirmDelete('thread');
                  return deleteOwnThread(thread.id)
                    .then(() => navigate('/forum'))
                    .catch(() => setErrors(['write.errGeneric']));
                }}
              >
                {confirmDelete === 'thread' ? t('admin.confirmDelete') : t('forum.delete')}
              </button>
            )}
            {isAdmin && <ModeratorButtons status={thread.status} onChange={(status) => run(() => setThreadStatus(thread.id, status))} />}
          </div>
        </footer>
      </article>

      <section className="stack">
        <h2>{t('forum.answersTitle')}</h2>
        {sorted.length === 0 && <p className="muted">{t('forum.noAnswers')}</p>}
        {sorted.map((r) => {
          const best = r.id === thread.acceptedReplyId;
          const mine = user?.uid === r.authorId;
          return (
            <article key={r.id} className={`card reply-card ${best ? 'best' : ''}`}>
              <header className="row between wrap">
                <span className="small">
                  <strong>{r.authorName}</strong> <AuthorTag post={r} />
                  {r.authorId === thread.authorId && <span className="badge badge-asker">{t('forum.asker')}</span>}
                  <span className="muted"> · {timeAgo(r.createdAt, lang)}</span>
                  <StatusBadge status={r.status} />
                </span>
                {best && <span className="badge badge-answered"><Icon name="check" /> {t('forum.bestAnswer')}</span>}
              </header>
              <p className="post-body">{r.body}</p>
              <footer className="row wrap reply-actions">
                {isAsker && !mine && r.status === 'visible' && (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => run(() => markBestAnswer(thread.id, best ? '' : r.id))}>
                    {best ? t('forum.unmarkBest') : t('forum.markBest')}
                  </button>
                )}
                {!mine && <ReportButton threadId={thread.id} target={r.id} />}
                {mine && canDelete(r.status) && (
                  <button
                    type="button"
                    className="link-button small danger"
                    onClick={() => {
                      if (confirmDelete !== r.id) return setConfirmDelete(r.id);
                      return run(() => deleteOwnReply(thread.id, r.id));
                    }}
                  >
                    {confirmDelete === r.id ? t('admin.confirmDelete') : t('forum.delete')}
                  </button>
                )}
                {isAdmin && <ModeratorButtons status={r.status} onChange={(status) => run(() => setReplyStatus(thread.id, r.id, status))} />}
              </footer>
            </article>
          );
        })}
      </section>

      <section className="card stack">
        <h2 className="h3">{t('forum.yourAnswer')}</h2>
        {!isVerifiedUser ? (
          <SignInPrompt titleKey="forum.signInTitle" textKey="forum.signInText" buttonKey="forum.signInButton" />
        ) : thread.status !== 'visible' ? (
          <p className="muted">{t(thread.status === 'pending' ? 'forum.notOpenYet' : 'forum.closed')}</p>
        ) : (
          <form
            className="stack"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              sendReply(false);
            }}
          >
            <label className="field">
              <span className="sr-only">{t('forum.yourAnswer')}</span>
              <textarea rows={5} value={reply.body} maxLength={FORUM_REPLY_MAX + 50} placeholder={t('forum.answerPlaceholder')} onChange={(e) => setReply((r) => ({ ...r, body: e.target.value }))} />
            </label>
            <label className="field">
              <span>{t('forum.nickname')}</span>
              <input type="text" value={reply.nickname} maxLength={NICKNAME_MAX} onChange={(e) => setReply((r) => ({ ...r, nickname: e.target.value }))} />
            </label>
            {errors.length > 0 && (
              <Alert type="error">
                <ul>{errors.map((key) => <li key={key}>{t(key, vars)}</li>)}</ul>
              </Alert>
            )}
            {insults.length > 0 && (
              <Alert type="warning">
                <p>{t('write.insultWarning', { words: insults.join(', ') })}</p>
                <div className="row wrap">
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setInsults([])}>{t('write.editIt')}</button>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => sendReply(true)} disabled={busy}>{t('write.submitAnyway')}</button>
                </div>
              </Alert>
            )}
            {sent && <Alert type="success">{t('forum.sent')}</Alert>}
            <button type="submit" className="btn btn-primary" disabled={busy}>
              {busy ? t('common.pleaseWait') : t('forum.postAnswer')}
            </button>
            <p className="muted small">{t('forum.answerNote')}</p>
          </form>
        )}
      </section>
    </div>
  );
}
