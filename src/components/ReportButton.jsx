// "Report" link with a small inline form. Works for reviews and for forum posts:
//   <ReportButton reviewId="abc" />
//   <ReportButton threadId="xyz" target="thread" />      (the question)
//   <ReportButton threadId="xyz" target={reply.id} />    (a reply)
// Owner: Tung Bach
import { useState } from 'react';
import { REPORT_REASONS } from '../data/constants';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { reportReview } from '../services/reviewService';
import { reportForumPost } from '../services/forumService';

export default function ReportButton({ reviewId, threadId, target }) {
  const { user, isVerifiedUser } = useAuth();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState(REPORT_REASONS[0]);
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | already | error

  // Only verified accounts can report (the security rules check this too).
  if (!isVerifiedUser || !(reviewId || (threadId && target))) return null;

  if (status === 'sent' || status === 'already') {
    return <span className="small muted">{status === 'sent' ? t('report.thanks') : t('report.already')}</span>;
  }

  if (!open) {
    return (
      <button type="button" className="link-button small danger" onClick={() => setOpen(true)}>
        🚩 {t('report.button')}
      </button>
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('sending');
    try {
      const result = reviewId
        ? await reportReview(user.uid, reviewId, reason, details)
        : await reportForumPost(user.uid, threadId, target, reason, details);
      setStatus(result);
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="report-form" onSubmit={handleSubmit}>
      <label className="field">
        <span>{t('report.reasonLabel')}</span>
        <select value={reason} onChange={(e) => setReason(e.target.value)}>
          {REPORT_REASONS.map((id) => (
            <option key={id} value={id}>{t(`report.reason.${id}`)}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>{t('report.detailsLabel')}</span>
        <textarea rows={2} maxLength={500} value={details} onChange={(e) => setDetails(e.target.value)} />
      </label>
      {status === 'error' && <p className="small error-text">{t('common.genericError')}</p>}
      <div className="row">
        <button type="submit" className="btn btn-danger btn-sm" disabled={status === 'sending'}>
          {t('report.send')}
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>
          {t('common.cancel')}
        </button>
      </div>
    </form>
  );
}
