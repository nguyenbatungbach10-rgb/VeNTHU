// "My account": the student's own reviews (with their status) and deleting the account.
// Only the author can see their pending or rejected reviews (see ownsReview in firestore.rules).
// Owner: Tung Bach
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getCatalog } from '../services/catalogService';
import {
  deleteMyOwnerRecord,
  deleteMyReview,
  deleteMyUnpublishedReviews,
  getMyReviews,
  requestReviewRemoval,
} from '../services/reviewService';
import { authErrorKey, confirmPassword, deleteCurrentAccount } from '../services/authService';
import { deleteMyPostLimit } from '../services/forumService';
import ReviewCard from '../components/ReviewCard';
import { Alert, EmptyState, Loading } from '../components/Feedback';
import useDocumentTitle from '../hooks/useDocumentTitle';

const STATUS_BADGE = {
  pending: 'badge-open',
  approved: 'badge-answered',
  rejected: 'badge-closed',
  removed: 'badge-closed',
};

function statusKey(review) {
  if (review.status === 'approved' && review.removalRequested) return 'removalRequested';
  return review.status;
}

function MyReviewActions({ review, onDeleted, onChanged }) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function run(action) {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    setBusy(true);
    setFailed(false);
    try {
      if (action === 'request') {
        await requestReviewRemoval(review.id);
        onChanged({ ...review, removalRequested: true });
      } else {
        await deleteMyReview(user.uid, review);
        onDeleted(review.id);
        if (action === 'rewrite') navigate(`/write?course=${review.courseId}&professor=${review.professorId}`);
      }
    } catch {
      setFailed(true);
      setBusy(false);
      setConfirming(false);
    }
  }

  let action = null;
  if (review.status === 'pending') action = 'delete';
  else if (review.status === 'rejected' || review.status === 'removed') action = 'rewrite';
  else if (review.status === 'approved' && !review.removalRequested) action = 'request';

  return (
    <div className="mod-actions">
      {action && (
        <button
          type="button"
          className={`btn btn-sm ${confirming ? 'btn-danger' : 'btn-ghost'}`}
          disabled={busy}
          onClick={() => run(action)}
        >
          {confirming ? t('account.confirm') : t(`account.action.${action}`)}
        </button>
      )}
      {confirming && !busy && (
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirming(false)}>
          {t('common.cancel')}
        </button>
      )}
      {failed && <span className="small error-text">{t('common.genericError')}</span>}
    </div>
  );
}

function MyReviews() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [items, setItems] = useState(null);
  const [catalog, setCatalog] = useState(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    setFailed(false);
    try {
      const [list, data] = await Promise.all([getMyReviews(user.uid), getCatalog()]);
      setItems(list);
      setCatalog(data);
    } catch {
      setFailed(true);
    }
  }, [user.uid]);

  useEffect(() => {
    load();
  }, [load]);

  const removeItem = (reviewId) => setItems((list) => list.filter((item) => item.owner.reviewId !== reviewId));
  const replaceReview = (review) =>
    setItems((list) => list.map((item) => (item.owner.reviewId === review.id ? { ...item, review } : item)));

  async function removeRecord(owner) {
    try {
      await deleteMyOwnerRecord(owner.id);
      removeItem(owner.reviewId);
    } catch {
      setFailed(true);
    }
  }

  if (failed) return <Alert type="error">{t('common.loadError')}</Alert>;
  if (!items) return <Loading />;
  if (items.length === 0) {
    return (
      <EmptyState title={t('account.noReviews')}>
        <Link className="btn btn-primary" to="/write">{t('account.writeFirst')}</Link>
      </EmptyState>
    );
  }

  return (
    <div className="stack">
      {items.map(({ owner, review }) => {
        const course = catalog?.courseMap[owner.courseId];
        if (!review) {
          return (
            <div key={owner.id} className="card stack">
              <p>{course ? `${course.code} · ${course.name}` : owner.courseId}</p>
              <p className="muted small">{t('account.missing')}</p>
              <div>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => removeRecord(owner)}>
                  {t('account.action.clean')}
                </button>
              </div>
            </div>
          );
        }
        const key = statusKey(review);
        return (
          <ReviewCard
            key={review.id}
            review={review}
            course={course}
            professor={catalog?.professorMap[review.professorId]}
            showReport={false}
          >
            <span className={`badge ${STATUS_BADGE[review.status] || 'badge-closed'}`}>{t(`account.status.${key}`)}</span>
            <span className="small muted">{t(`account.help.${key}`)}</span>
            {review.moderatorNote && review.status !== 'approved' && (
              <span className="small muted">
                {t('account.reason')}: {t(`report.reason.${review.moderatorNote}`)}
              </span>
            )}
            <MyReviewActions review={review} onDeleted={removeItem} onChanged={replaceReview} />
          </ReviewCard>
        );
      })}
    </div>
  );
}

// Deletes the sign-in account and the private data linked to it.
function DeleteAccount() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (!confirming) {
      setConfirming(true);
      return;
    }
    setBusy(true);
    setError('');
    try {
      await confirmPassword(password);
    } catch (err) {
      setError(t(authErrorKey(err)));
      setBusy(false);
      setConfirming(false);
      return;
    }
    try {
      const uid = user.uid;
      await deleteMyUnpublishedReviews(uid);
      await deleteMyPostLimit(uid).catch(() => {});
      try {
        window.localStorage.removeItem(`venthu.nickname.${uid}`);
      } catch {
        // storage blocked: nothing to remove
      }
      await deleteCurrentAccount();
      navigate('/', { replace: true });
    } catch (err) {
      setError(t(authErrorKey(err)));
      setBusy(false);
      setConfirming(false);
    }
  }

  return (
    <form className="card stack" onSubmit={handleSubmit}>
      <p>{t('account.deleteText')}</p>
      <ul className="muted small">
        <li>{t('account.deleteRemoved')}</li>
        <li>{t('account.deleteKept')}</li>
        <li>{t('account.deleteForum')}</li>
      </ul>
      <label className="field">
        <span>{t('account.deletePassword')}</span>
        <input
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setConfirming(false);
          }}
        />
      </label>
      {error && <Alert type="error">{error}</Alert>}
      <div className="row wrap">
        <button type="submit" className="btn btn-danger" disabled={busy || !password}>
          {busy ? t('common.pleaseWait') : confirming ? t('account.deleteConfirm') : t('account.deleteButton')}
        </button>
        {confirming && !busy && (
          <button type="button" className="btn btn-ghost" onClick={() => setConfirming(false)}>
            {t('common.cancel')}
          </button>
        )}
      </div>
    </form>
  );
}

export default function AccountPage() {
  const { t } = useLanguage();
  useDocumentTitle(t('account.title'));
  const { user } = useAuth();

  return (
    <div className="stack-lg">
      <header className="page-head">
        <h1>{t('account.title')}</h1>
        <p className="muted">{t('account.signedInAs', { email: user.email })}</p>
      </header>

      <section className="stack">
        <div className="section-head">
          <h2>{t('account.myReviews')}</h2>
        </div>
        <p className="muted small">{t('account.privateNote')}</p>
        <MyReviews />
      </section>

      <section className="stack">
        <div className="section-head">
          <h2>{t('account.deleteTitle')}</h2>
        </div>
        <DeleteAccount />
      </section>
    </div>
  );
}
