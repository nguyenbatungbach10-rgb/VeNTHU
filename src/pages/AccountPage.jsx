// "My account": the optional profile, the student's own reviews and forum posts (with their status),
// and deleting the account.
// Only the author can see their pending or rejected reviews (see ownsReview in firestore.rules).
// Owner: Tung Bach
import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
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
import { getMyPosts, randomNickname, timeAgo } from '../services/forumService';
import {
  deleteProfile,
  entryYears,
  saveProfile,
  validateProfile,
  yearOfStudy,
} from '../services/profileService';
import { DEPARTMENTS } from '../data/constants';
import { NICKNAME_MAX, SITE_NAME } from '../config';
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

const toForm = (profile) => ({
  nickname: profile?.nickname || '',
  year: profile?.year || '',
  departmentId: profile?.departmentId || '',
  showOnForum: Boolean(profile?.showOnForum),
});

// Every field is optional. Saving replaces the whole profile, so an emptied field is removed from the server.
// Owner: Quang
function ProfileForm() {
  const { t, pick } = useLanguage();
  const { user, profile, setProfile } = useAuth();
  const [form, setForm] = useState(() => toForm(profile));
  const [errors, setErrors] = useState([]);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(''); // translation key of the last success message
  const [failed, setFailed] = useState(false);
  const years = entryYears();
  const canShow = Boolean(form.year || form.departmentId);

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setDone('');
    setErrors([]);
  }

  async function run(action) {
    setBusy(true);
    setFailed(false);
    setDone('');
    try {
      await action();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const problems = validateProfile(form);
    if (problems.length) return setErrors(problems);
    return run(async () => {
      const saved = await saveProfile(user.uid, form);
      setProfile(saved);
      setForm(toForm(saved));
      setDone(saved || !profile ? 'profile.saved' : 'profile.cleared');
    });
  }

  function handleDelete() {
    run(async () => {
      await deleteProfile(user.uid);
      setProfile(null);
      setForm(toForm(null));
      setDone('profile.deleted');
    });
  }

  return (
    <form className="card stack" onSubmit={handleSubmit}>
      <p className="muted small">
        {t('profile.optional', { site: SITE_NAME })} {t('profile.private')}
      </p>
      <div className="field">
        <label className="field-label" htmlFor="profile-nickname">{t('profile.nickname')}</label>
        <div className="row wrap">
          <input
            id="profile-nickname"
            className="grow"
            type="text"
            maxLength={NICKNAME_MAX}
            value={form.nickname}
            onChange={(e) => set('nickname', e.target.value)}
          />
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => set('nickname', randomNickname())}>
            {t('profile.suggest')}
          </button>
        </div>
        <small className="muted">{t('profile.nicknameHint')}</small>
      </div>
      <label className="field">
        <span>{t('profile.year')}</span>
        <select value={form.year} onChange={(e) => set('year', e.target.value)}>
          <option value="">{t('profile.noAnswer')}</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {t('profile.yearOption', { y, w: Number(y) + 1911, now: t(`profile.yearShort.${yearOfStudy(y)}`) })}
            </option>
          ))}
          <option value="grad">{t('profile.yearGrad')}</option>
          <option value="exchange">{t('profile.yearExchange')}</option>
        </select>
        <small className="muted">{t('profile.yearHint')}</small>
      </label>
      <label className="field">
        <span>{t('profile.department')}</span>
        <select value={form.departmentId} onChange={(e) => set('departmentId', e.target.value)}>
          <option value="">{t('profile.noAnswer')}</option>
          {DEPARTMENTS.filter((d) => d.id !== 'other').map((d) => (
            <option key={d.id} value={d.id}>{pick(d.name)}</option>
          ))}
        </select>
        <small className="muted">{t('profile.departmentHint')}</small>
      </label>
      <div className="field">
        <label className="checkbox">
          <input
            type="checkbox"
            checked={canShow && form.showOnForum}
            disabled={!canShow}
            onChange={(e) => set('showOnForum', e.target.checked)}
          />
          <span>{t('profile.showOnForum')}</span>
        </label>
        <small className="muted">{canShow ? t('profile.showOnForumHint') : t('profile.showOnForumNeeds')}</small>
      </div>
      <p className="muted small">{t('profile.removeHint')}</p>
      {errors.length > 0 && <Alert type="error">{errors.map((key) => <p key={key}>{t(key)}</p>)}</Alert>}
      {failed && <Alert type="error">{t('common.genericError')}</Alert>}
      {done && <Alert type="success">{t(done)}</Alert>}
      <div className="row wrap">
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? t('common.pleaseWait') : t('profile.save')}
        </button>
        {profile && (
          <button type="button" className="btn btn-ghost" disabled={busy} onClick={handleDelete}>
            {t('profile.deleteAll')}
          </button>
        )}
      </div>
    </form>
  );
}

// The student's own forum questions and answers, with their status. Deleting happens on the question page.
function MyPosts() {
  const { t, lang } = useLanguage();
  const { user } = useAuth();
  const [items, setItems] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getMyPosts(user.uid)
      .then((list) => active && setItems(list))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, [user.uid]);

  if (failed) return <Alert type="error">{t('common.loadError')}</Alert>;
  if (!items) return <Loading />;
  if (items.length === 0) {
    return (
      <EmptyState title={t('account.noPosts')}>
        <Link className="btn btn-primary" to="/forum/new">{t('forum.ask')}</Link>
      </EmptyState>
    );
  }

  return (
    <div className="stack">
      {items.map(({ key, threadId, target, post, thread }) => {
        const question = target === 'thread';
        let heading = t('account.answerGone');
        if (question) heading = `${t('account.question')}: ${post.title}`;
        else if (thread) heading = t('account.answerTo', { title: thread.title });
        const body = post.body.length > 170 ? `${post.body.slice(0, 170).trim()}…` : post.body;
        const content = (
          <>
            <p><strong>{heading}</strong></p>
            <p className="muted small thread-excerpt">{body}</p>
            <div className="row wrap">
              <span className={`badge ${STATUS_BADGE[post.status === 'visible' ? 'approved' : post.status] || 'badge-closed'}`}>
                {t(`account.postStatus.${post.status}`)}
              </span>
              <span className="small muted">{post.authorName} · {timeAgo(post.createdAt, lang)}</span>
            </div>
          </>
        );
        return thread || question ? (
          <Link key={key} to={`/forum/${threadId}`} className="card stack my-post">{content}</Link>
        ) : (
          <div key={key} className="card stack my-post">{content}</div>
        );
      })}
    </div>
  );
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
  const { user, profile } = useAuth();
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
      if (profile) await deleteProfile(uid);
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
        <li>{t('account.deleteProfile')}</li>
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
  const { hash, key } = useLocation();

  // The account menu links to #profile, #reviews and #posts (key changes on every click, even to the
  // same section). Wait a frame: on arrival from another page, Layout scrolls to the top first.
  useEffect(() => {
    if (!hash) return undefined;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash, key]);

  return (
    <div className="stack-lg">
      <header className="page-head">
        <h1>{t('account.title')}</h1>
        <p className="muted">{t('account.signedInAs', { email: user.email })}</p>
      </header>

      <section className="stack" id="profile">
        <div className="section-head">
          <h2>{t('profile.title')}</h2>
        </div>
        <ProfileForm />
      </section>

      <section className="stack" id="reviews">
        <div className="section-head">
          <h2>{t('account.myReviews')}</h2>
        </div>
        <p className="muted small">{t('account.privateNote')}</p>
        <MyReviews />
      </section>

      <section className="stack" id="posts">
        <div className="section-head">
          <h2>{t('account.myPosts')}</h2>
        </div>
        <p className="muted small">{t('account.myPostsNote')}</p>
        <MyPosts />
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
