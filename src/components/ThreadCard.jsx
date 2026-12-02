// One forum question in a list (forum page, home page, course page).
// Owner: Tung Bach
import { Link } from 'react-router-dom';
import { findDepartment } from '../data/constants';
import AuthorTag from './AuthorTag';
import Icon from './Icon';
import { useLanguage } from '../i18n/LanguageContext';
import { timeAgo } from '../services/forumService';

export default function ThreadCard({ thread, courseMap = {} }) {
  const { t, pick, lang } = useLanguage();
  const dept = thread.departmentId ? findDepartment(thread.departmentId) : null;
  const excerpt = thread.body.length > 170 ? `${thread.body.slice(0, 170).trim()}…` : thread.body;

  return (
    <Link to={`/forum/${thread.id}`} className="card thread-card">
      <div className="thread-card-main">
        <h3>{thread.title}</h3>
        <p className="muted small thread-excerpt">{excerpt}</p>
        <div className="thread-tags">
          {thread.acceptedReplyId && <span className="badge badge-answered"><Icon name="check" /> {t('forum.answered')}</span>}
          {!thread.replyCount && <span className="badge badge-open">{t('forum.noRepliesYet')}</span>}
          {dept && <span className="chip chip-info">{pick(dept.name)}</span>}
          {(thread.courseIds || []).map((id) => (
            <span key={id} className="chip chip-course">{courseMap[id]?.code || id}</span>
          ))}
          {thread.isDemo && <span className="badge badge-demo">{t('common.demo')}</span>}
        </div>
      </div>
      <div className="thread-card-side small">
        <span className="reply-count">
          <strong>{thread.replyCount || 0}</strong> {t('forum.repliesShort', { n: thread.replyCount || 0 })}
        </span>
        <span className="muted">{thread.authorName} <AuthorTag post={thread} /></span>
        <span className="muted">{timeAgo(thread.lastReplyAt, lang)}</span>
      </div>
    </Link>
  );
}
