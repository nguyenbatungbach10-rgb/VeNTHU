// Forum home: everyone can read questions about course selection; signed-in users can ask and answer.
// Owner: Tung Bach
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { DEPARTMENTS } from '../data/constants';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getCatalog, matchesSearch, toMillis } from '../services/catalogService';
import { getMyPendingPosts, getThreads } from '../services/forumService';
import ThreadCard from '../components/ThreadCard';
import { Alert, EmptyState, Loading } from '../components/Feedback';
import { PageBand } from '../components/wind/WindArt';
import useDocumentTitle from '../hooks/useDocumentTitle';

// The signed-in student's own questions and answers that no moderator has approved yet.
function MyPendingPosts() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const uid = user?.uid;
  const [posts, setPosts] = useState([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setPosts([]);
    setFailed(false);
    if (!uid) return undefined;
    let active = true;
    getMyPendingPosts(uid)
      .then((list) => active && setPosts(list))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, [uid]);

  if (failed) return <Alert type="error">{t('forum.pendingError')}</Alert>;
  if (!posts.length) return null;
  return (
    <section className="card">
      <h2 className="h3">{t('forum.myPending')}</h2>
      <p className="muted small">{t('forum.myPendingHint')}</p>
      <ul className="link-list">
        {posts.map(({ key, threadId, target, post, thread }) => (
          <li key={key}>
            <Link to={`/forum/${threadId}`}>
              <span>{target === 'thread' ? post.title : t('forum.answerTo', { title: thread?.title || '–' })}</span>
              <span className="badge badge-open">{t('forum.status.pending')}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ForumPage() {
  const { t, pick } = useLanguage();
  useDocumentTitle(t('nav.forum'));
  const [threads, setThreads] = useState(null);
  const [catalog, setCatalog] = useState(null);
  const [failed, setFailed] = useState(false);
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('');
  const [unansweredOnly, setUnansweredOnly] = useState(false);
  const [sort, setSort] = useState('activity');

  useEffect(() => {
    let active = true;
    Promise.all([getThreads(), getCatalog()])
      .then(([list, data]) => {
        if (!active) return;
        setThreads(list);
        setCatalog(data);
      })
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, []);

  const visible = useMemo(() => {
    if (!threads) return [];
    const courseMap = catalog?.courseMap || {};
    const list = threads.filter((thread) => {
      const courses = (thread.courseIds || []).flatMap((id) => [courseMap[id]?.code, courseMap[id]?.name]);
      return (
        (!dept || thread.departmentId === dept)
        && (!unansweredOnly || !thread.replyCount)
        && matchesSearch([thread.title, thread.body, thread.authorName, ...courses], search)
      );
    });
    if (sort === 'newest') list.sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
    if (sort === 'replies') list.sort((a, b) => (b.replyCount || 0) - (a.replyCount || 0));
    return list; // 'activity' = the order from Firestore (latest reply first)
  }, [threads, catalog, search, dept, unansweredOnly, sort]);

  return (
    <div className="stack-lg">
      <PageBand tone="gold" kite="fish">
        <header className="page-head row between wrap">
          <div>
            <h1>{t('forum.title')}</h1>
            <p className="muted">{t('forum.subtitle')}</p>
          </div>
          <Link to="/forum/new" className="btn btn-primary">{t('forum.ask')}</Link>
        </header>
      </PageBand>

      <aside className="disclaimer compact" role="note">
        <p>{t('forum.note')}</p>
      </aside>

      <MyPendingPosts />

      <div className="card filters forum-filters">
        <label className="field grow">
          <span>{t('browse.search')}</span>
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t('forum.searchPlaceholder')} />
        </label>
        <label className="field">
          <span>{t('browse.department')}</span>
          <select value={dept} onChange={(e) => setDept(e.target.value)}>
            <option value="">{t('browse.all')}</option>
            {DEPARTMENTS.map((d) => (
              <option key={d.id} value={d.id}>{pick(d.name)}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{t('browse.sort')}</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="activity">{t('forum.sortActivity')}</option>
            <option value="newest">{t('forum.sortNewest')}</option>
            <option value="replies">{t('forum.sortReplies')}</option>
          </select>
        </label>
        <label className="checkbox">
          <input type="checkbox" checked={unansweredOnly} onChange={(e) => setUnansweredOnly(e.target.checked)} />
          <span>{t('forum.unansweredOnly')}</span>
        </label>
      </div>

      {failed && <Alert type="error">{t('common.loadError')}</Alert>}
      {!threads && !failed && <Loading />}

      {threads && visible.length === 0 && (
        <EmptyState title={threads.length ? t('browse.noResults') : t('forum.emptyTitle')}>
          <p className="muted">{threads.length ? t('browse.noResultsHint') : t('forum.emptyText')}</p>
          {!threads.length && <Link to="/forum/new" className="btn btn-primary">{t('forum.ask')}</Link>}
        </EmptyState>
      )}

      <div className="stack">
        {visible.map((thread) => (
          <ThreadCard key={thread.id} thread={thread} courseMap={catalog?.courseMap} />
        ))}
      </div>
    </div>
  );
}
