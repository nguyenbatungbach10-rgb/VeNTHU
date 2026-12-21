// Moderator dashboard: pending reviews, pending forum posts, review reports, forum reports and data tools.
// Only accounts in the "admins" collection can open it (RequireAuth adminOnly + firestore.rules).
// Owner: Tung Bach
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { REPORT_REASONS } from '../data/constants';
import { useLanguage } from '../i18n/LanguageContext';
import { getCatalog, toDate } from '../services/catalogService';
import {
  banReviewAuthor,
  getOpenReports,
  getReviewsByStatus,
  importCatalog,
  loadDemoData,
  loadExampleReviews,
  recomputeAllStats,
  removeDemoData,
  resolveReports,
  setReviewStatus,
} from '../services/adminService';
import {
  banUser,
  getOpenForumReports,
  getPendingPosts,
  recountAnswers,
  resolveForumReports,
  setReplyStatus,
  setThreadStatus,
  timeAgo,
} from '../services/forumService';
import { getModerationCounts } from '../services/moderationCounts';
import ReviewCard from '../components/ReviewCard';
import { Alert, EmptyState, Loading } from '../components/Feedback';
import { PageBand } from '../components/wind/WindArt';
import useDocumentTitle from '../hooks/useDocumentTitle';

const TABS = ['pending', 'posts', 'reports', 'forum', 'data'];

export default function AdminPage() {
  const { t } = useLanguage();
  useDocumentTitle(t('admin.title'));
  const [tab, setTab] = useState('pending');
  const [counts, setCounts] = useState({});

  // How many reviews and forum posts are waiting, shown on their tabs.
  const refreshCounts = useCallback(() => {
    getModerationCounts().then(setCounts).catch(() => setCounts({}));
  }, []);

  useEffect(() => {
    refreshCounts();
  }, [tab, refreshCounts]);

  const waiting = { pending: counts.pending, posts: counts.forumPending };

  return (
    <div className="stack-lg">
      <PageBand tone="butter">
        <header>
          <h1>{t('admin.title')}</h1>
          <p className="muted">{t('admin.subtitle')}</p>
        </header>
      </PageBand>
      <div className="tabs" role="tablist">
        {TABS.map((id) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}>
            {t(`admin.tab.${id}`)}{waiting[id] > 0 && ` (${waiting[id]})`}
          </button>
        ))}
      </div>
      {tab === 'pending' && <ReviewsTab onModerated={refreshCounts} />}
      {tab === 'posts' && <ForumPostsTab onModerated={refreshCounts} />}
      {tab === 'reports' && <ReportsTab />}
      {tab === 'forum' && <ForumReportsTab />}
      {tab === 'data' && <DataTab />}
    </div>
  );
}

// ---------- Reviews queue ----------

function ModerationActions({ review, onDone }) {
  const { t } = useLanguage();
  const [reason, setReason] = useState(REPORT_REASONS[0]);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function run(nextStatus) {
    setBusy(true);
    setFailed(false);
    try {
      let note = reason;
      if (nextStatus === 'approved') note = '';
      else if (nextStatus === 'removed' && review.removalRequested) note = 'author_request';
      await setReviewStatus(review, nextStatus, note);
      onDone(review.id);
    } catch {
      setFailed(true);
      setBusy(false);
    }
  }

  return (
    <div className="mod-actions">
      {review.status !== 'approved' && (
        <button type="button" className="btn btn-success btn-sm" disabled={busy} onClick={() => run('approved')}>
          {t('admin.approve')}
        </button>
      )}
      <select aria-label={t('admin.reason')} value={reason} onChange={(e) => setReason(e.target.value)}>
        {REPORT_REASONS.map((id) => (
          <option key={id} value={id}>{t(`report.reason.${id}`)}</option>
        ))}
      </select>
      {review.status === 'pending' && (
        <button type="button" className="btn btn-danger btn-sm" disabled={busy} onClick={() => run('rejected')}>
          {t('admin.reject')}
        </button>
      )}
      {review.status === 'approved' && (
        <button type="button" className="btn btn-danger btn-sm" disabled={busy} onClick={() => run('removed')}>
          {t('admin.remove')}
        </button>
      )}
      {failed && <span className="small error-text">{t('common.genericError')}</span>}
    </div>
  );
}

function ReviewsTab({ onModerated }) {
  const { t } = useLanguage();
  const [status, setStatus] = useState('pending');
  const [reviews, setReviews] = useState(null);
  const [catalog, setCatalog] = useState(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    setReviews(null);
    setFailed(false);
    try {
      const [list, data] = await Promise.all([getReviewsByStatus(status), getCatalog()]);
      setReviews(list);
      setCatalog(data);
    } catch {
      setFailed(true);
    }
  }, [status]);

  useEffect(() => {
    load();
  }, [load]);

  const removeFromList = (id) => {
    setReviews((list) => list.filter((r) => r.id !== id));
    onModerated();
  };

  return (
    <section className="stack">
      <div className="row between wrap">
        <label className="field inline">
          <span>{t('admin.show')}</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {['pending', 'removalRequested', 'approved', 'rejected', 'removed'].map((s) => (
              <option key={s} value={s}>{t(`admin.status.${s}`)}</option>
            ))}
          </select>
        </label>
        <button type="button" className="btn btn-ghost btn-sm" onClick={load}>{t('admin.refresh')}</button>
      </div>
      {status === 'pending' && <Alert type="info">{t('admin.pendingHelp')}</Alert>}
      {status === 'removalRequested' && <Alert type="info">{t('admin.removalHelp')}</Alert>}
      {failed && <Alert type="error">{t('common.loadError')}</Alert>}
      {!reviews && !failed && <Loading />}
      {reviews && reviews.length === 0 && <EmptyState title={t('admin.queueEmpty')} />}
      {reviews?.map((review) => (
        <ReviewCard
          key={review.id}
          review={review}
          course={catalog?.courseMap[review.courseId]}
          professor={catalog?.professorMap[review.professorId]}
          showReport={false}
        >
          {review.moderatorNote && <span className="small muted">{t('admin.note')}: {t(`report.reason.${review.moderatorNote}`)}</span>}
          <ModerationActions review={review} onDone={removeFromList} />
        </ReviewCard>
      ))}
    </section>
  );
}

// ---------- Forum posts waiting for approval ----------

function PendingPost({ item, onDone }) {
  const { t, lang } = useLanguage();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const { key, threadId, target, post, thread } = item;

  async function run(status) {
    setBusy(true);
    setFailed(false);
    try {
      if (target === 'thread') await setThreadStatus(threadId, status);
      else await setReplyStatus(threadId, target, status);
      onDone(key);
    } catch {
      setFailed(true);
      setBusy(false);
    }
  }

  return (
    <article className="card stack">
      <p className="small">
        <span className="badge badge-open">{t(target === 'thread' ? 'admin.forumQuestion' : 'admin.forumReply')}</span>{' '}
        <strong>{post.authorName}</strong> <span className="muted">· {timeAgo(post.createdAt, lang)}</span>
      </p>
      {target === 'thread'
        ? <h3 className="h4">{post.title}</h3>
        : <p className="muted small">{t('forum.answerTo', { title: thread?.title || '–' })}</p>}
      <p className="post-body">{post.body}</p>
      <Link to={`/forum/${threadId}`} className="small">{t('admin.openThread')}</Link>
      <div className="row wrap">
        <button type="button" className="btn btn-success btn-sm" disabled={busy} onClick={() => run('visible')}>{t('admin.approve')}</button>
        <button type="button" className="btn btn-danger btn-sm" disabled={busy} onClick={() => run('hidden')}>{t('admin.reject')}</button>
        {failed && <span className="small error-text">{t('common.genericError')}</span>}
      </div>
    </article>
  );
}

function ForumPostsTab({ onModerated }) {
  const { t } = useLanguage();
  const [posts, setPosts] = useState(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    setPosts(null);
    setFailed(false);
    try {
      setPosts(await getPendingPosts());
    } catch {
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function removeFromList(key) {
    setPosts((list) => list.filter((item) => item.key !== key));
    onModerated();
  }

  return (
    <section className="stack">
      <div className="row between wrap">
        <h2 className="h3">{t('admin.pendingPosts')}</h2>
        <button type="button" className="btn btn-ghost btn-sm" onClick={load}>{t('admin.refresh')}</button>
      </div>
      <Alert type="info">{t('admin.pendingPostsHelp')}</Alert>
      {failed && <Alert type="error">{t('common.loadError')}</Alert>}
      {!posts && !failed && <Loading />}
      {posts && posts.length === 0 && <EmptyState title={t('admin.queueEmpty')} />}
      {posts?.map((item) => <PendingPost key={item.key} item={item} onDone={removeFromList} />)}
    </section>
  );
}

// ---------- Reports ----------

function ReportGroup({ group, catalog, onDone }) {
  const { t, lang } = useLanguage();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);
  const { review, reports } = group;
  const mainReason = reports[0]?.reason || 'other';

  async function handle(action) {
    setBusy(true);
    setMessage(null);
    try {
      if (action !== 'kept' && review && review.status === 'approved') {
        await setReviewStatus(review, 'removed', mainReason);
      }
      if (action === 'ban') {
        const banned = await banReviewAuthor(group.reviewId, mainReason);
        if (!banned) setMessage(t('admin.noAuthor'));
      }
      await resolveReports(reports, action === 'kept' ? 'kept' : 'removed');
      onDone(group.reviewId);
    } catch {
      setMessage(t('common.genericError'));
      setBusy(false);
    }
  }

  return (
    <div className="card stack report-group">
      <h3 className="h4">{t('admin.reportCount', { n: reports.length })}</h3>
      <ul className="small">
        {reports.map((r) => (
          <li key={r.id}>
            <strong>{t(`report.reason.${r.reason}`)}</strong>
            {r.details && ` — “${r.details}”`}
            {toDate(r.createdAt) && <span className="muted"> · {toDate(r.createdAt).toLocaleDateString(lang === 'zh' ? 'zh-TW' : 'en-US')}</span>}
          </li>
        ))}
      </ul>
      {review ? (
        <ReviewCard
          review={review}
          course={catalog?.courseMap[review.courseId]}
          professor={catalog?.professorMap[review.professorId]}
          showReport={false}
        />
      ) : (
        <p className="muted">{t('admin.reviewGone')}</p>
      )}
      <div className="row wrap">
        <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => handle('kept')}>{t('admin.keep')}</button>
        <button type="button" className="btn btn-danger btn-sm" disabled={busy} onClick={() => handle('removed')}>{t('admin.remove')}</button>
        <button type="button" className="btn btn-danger btn-sm" disabled={busy} onClick={() => handle('ban')}>{t('admin.removeAndBan')}</button>
      </div>
      {message && <Alert type="warning">{message}</Alert>}
    </div>
  );
}

function ReportsTab() {
  const { t } = useLanguage();
  const [groups, setGroups] = useState(null);
  const [catalog, setCatalog] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    Promise.all([getOpenReports(), getCatalog()])
      .then(([list, data]) => {
        setGroups(list);
        setCatalog(data);
      })
      .catch(() => setFailed(true));
  }, []);

  if (failed) return <Alert type="error">{t('common.loadError')}</Alert>;
  if (!groups) return <Loading />;
  if (groups.length === 0) return <EmptyState title={t('admin.noReports')} />;

  return (
    <section className="stack">
      <Alert type="info">{t('admin.reportsHelp')}</Alert>
      {groups.map((group) => (
        <ReportGroup
          key={group.reviewId}
          group={group}
          catalog={catalog}
          onDone={(id) => setGroups((list) => list.filter((g) => g.reviewId !== id))}
        />
      ))}
    </section>
  );
}

// ---------- Forum reports ----------

function ForumReportGroup({ group, onDone }) {
  const { t, lang } = useLanguage();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);
  const post = group.target === 'thread' ? group.thread : group.reply;
  const mainReason = group.reports[0]?.reason || 'other';

  async function handle(action) {
    setBusy(true);
    setMessage(null);
    try {
      if (action !== 'kept' && post) {
        if (group.target === 'thread') await setThreadStatus(group.threadId, 'hidden');
        else await setReplyStatus(group.threadId, group.target, 'hidden');
      }
      if (action === 'ban' && post) await banUser(post.authorId, mainReason);
      await resolveForumReports(group.reports, action === 'kept' ? 'kept' : 'hidden');
      onDone(group.key);
    } catch {
      setMessage(t('common.genericError'));
      setBusy(false);
    }
  }

  return (
    <div className="card stack report-group">
      <h3 className="h4">
        {t('admin.reportCount', { n: group.reports.length })} ·{' '}
        {group.target === 'thread' ? t('admin.forumQuestion') : t('admin.forumReply')}
      </h3>
      <ul className="small">
        {group.reports.map((r) => (
          <li key={r.id}>
            <strong>{t(`report.reason.${r.reason}`)}</strong>
            {r.details && ` — “${r.details}”`}
          </li>
        ))}
      </ul>
      {post ? (
        <div className="reply-card quoted">
          <p className="small">
            <strong>{post.authorName}</strong> <span className="muted">· {timeAgo(post.createdAt, lang)} · {post.status}</span>
          </p>
          {group.target === 'thread' && <p><strong>{post.title}</strong></p>}
          <p className="post-body">{post.body}</p>
          <Link to={`/forum/${group.threadId}`} className="small">{t('admin.openThread')}</Link>
        </div>
      ) : (
        <p className="muted">{t('admin.postGone')}</p>
      )}
      <div className="row wrap">
        <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => handle('kept')}>{t('admin.keepPost')}</button>
        <button type="button" className="btn btn-danger btn-sm" disabled={busy} onClick={() => handle('hidden')}>{t('forum.hide')}</button>
        <button type="button" className="btn btn-danger btn-sm" disabled={busy} onClick={() => handle('ban')}>{t('admin.hideAndBan')}</button>
      </div>
      {message && <Alert type="warning">{message}</Alert>}
    </div>
  );
}

function ForumReportsTab() {
  const { t } = useLanguage();
  const [groups, setGroups] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getOpenForumReports()
      .then(setGroups)
      .catch(() => setFailed(true));
  }, []);

  if (failed) return <Alert type="error">{t('common.loadError')}</Alert>;
  if (!groups) return <Loading />;
  if (groups.length === 0) return <EmptyState title={t('admin.noReports')} />;

  return (
    <section className="stack">
      <Alert type="info">{t('admin.forumReportsHelp')}</Alert>
      {groups.map((group) => (
        <ForumReportGroup
          key={group.key}
          group={group}
          onDone={(key) => setGroups((list) => list.filter((g) => g.key !== key))}
        />
      ))}
    </section>
  );
}

// ---------- Data tools ----------

const IMPORT_EXAMPLE = `{
  "professors": [
    { "id": "jane-wu", "name": "Jane Wu", "title": "Professor", "departmentId": "cs" }
  ],
  "courses": [
    {
      "id": "cs1010", "code": "CS 1010", "name": "Introduction to Computer Science",
      "nameZh": "計算機概論", "departmentId": "cs", "credits": 3, "language": "en",
      "level": 1000, "description": "…", "prerequisites": [],
      "professorIds": ["jane-wu"], "skills": ["programming"]
    }
  ]
}`;

function DataTab() {
  const { t } = useLanguage();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [json, setJson] = useState('');

  async function run(task) {
    setBusy(true);
    setMessage(null);
    try {
      await task();
    } catch (err) {
      setMessage({ type: 'error', text: err?.message || t('common.genericError') });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="stack">
      <div className="grid two">
        <div className="card stack">
          <h2 className="h3">{t('admin.demoTitle')}</h2>
          <p className="muted small">{t('admin.demoText')}</p>
          <button
            type="button"
            className="btn btn-primary"
            disabled={busy}
            onClick={() => run(async () => {
              const n = await loadDemoData();
              setMessage({ type: 'success', text: t('admin.demoLoaded', n) });
            })}
          >
            {t('admin.loadDemo')}
          </button>
          <p className="muted small">{t('admin.examplesText')}</p>
          <button
            type="button"
            className="btn btn-ghost"
            disabled={busy}
            onClick={() => run(async () => {
              const result = await loadExampleReviews();
              setMessage({ type: 'success', text: t('admin.examplesLoaded', result) });
            })}
          >
            {t('admin.loadExamples')}
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            disabled={busy}
            onClick={() => run(async () => {
              const result = await loadExampleReviews({ rated: true });
              setMessage({ type: 'success', text: t('admin.examplesLoadedRated', result) });
            })}
          >
            {t('admin.loadExamplesRated')}
          </button>
          <button
            type="button"
            className="btn btn-danger"
            disabled={busy}
            onClick={() => {
              if (!confirmRemove) {
                setConfirmRemove(true);
                return;
              }
              setConfirmRemove(false);
              run(async () => {
                const n = await removeDemoData();
                setMessage({ type: 'success', text: t('admin.demoRemoved', { n }) });
              });
            }}
          >
            {confirmRemove ? t('admin.confirmDelete') : t('admin.removeDemo')}
          </button>
        </div>

        <div className="card stack">
          <h2 className="h3">{t('admin.statsTitle')}</h2>
          <p className="muted small">{t('admin.statsText')}</p>
          <button
            type="button"
            className="btn btn-ghost"
            disabled={busy}
            onClick={() => run(async () => {
              await recomputeAllStats();
              setMessage({ type: 'success', text: t('admin.statsDone') });
            })}
          >
            {t('admin.recompute')}
          </button>
          <p className="muted small">{t('admin.recountText')}</p>
          <button
            type="button"
            className="btn btn-ghost"
            disabled={busy}
            onClick={() => run(async () => {
              const n = await recountAnswers();
              setMessage({ type: 'success', text: t('admin.recountDone', { n }) });
            })}
          >
            {t('admin.recount')}
          </button>
          <h2 className="h3">{t('admin.addAdminTitle')}</h2>
          <p className="muted small">{t('admin.addAdminText')}</p>
        </div>
      </div>

      <div className="card stack">
        <h2 className="h3">{t('admin.importTitle')}</h2>
        <p className="muted small">{t('admin.importText')}</p>
        <textarea rows={10} className="code" value={json} onChange={(e) => setJson(e.target.value)} placeholder={IMPORT_EXAMPLE} />
        <button
          type="button"
          className="btn btn-primary"
          disabled={busy || !json.trim()}
          onClick={() => run(async () => {
            const n = await importCatalog(json);
            setMessage({ type: 'success', text: t('admin.imported', n) });
            setJson('');
          })}
        >
          {t('admin.import')}
        </button>
      </div>

      {busy && <Loading />}
      {message && <Alert type={message.type}>{message.text}</Alert>}
    </section>
  );
}
