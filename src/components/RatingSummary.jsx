// Big rating number + bars for difficulty and clarity.
// Owner: Quang
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { MIN_REVIEWS_TO_SHOW_SCORE } from '../config';
import { EMPTY_STATS, hasEnoughReviews } from '../services/stats';
import Stars from './Stars';

export function ScoreBar({ label, value = 0, max = 5, hint }) {
  return (
    <div className="score-bar">
      <div className="score-bar-label">
        <span>{label}</span>
        <strong>{value ? value.toFixed(1) : '–'}</strong>
      </div>
      <div className="bar" role="presentation">
        <motion.div
          className="bar-fill"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: value / max }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 90, damping: 16 }}
        />
      </div>
      {hint && <small className="muted">{hint}</small>}
    </div>
  );
}

export default function RatingSummary({ stats }) {
  const { t } = useLanguage();
  const s = { ...EMPTY_STATS, ...stats };

  if (!hasEnoughReviews(s)) {
    return (
      <div className="card rating-summary rating-empty">
        <p className="muted">{s.count ? t('stats.notEnough', { count: s.count, min: MIN_REVIEWS_TO_SHOW_SCORE }) : t('stats.noReviews')}</p>
      </div>
    );
  }

  return (
    <div className="card rating-summary">
      <div className="big-score">
        <span className="big-number">{s.overall.toFixed(1)}</span>
        <Stars value={s.overall} size="lg" />
        <span className="muted small">{t('stats.basedOn', { n: s.count })}</span>
        {s.exampleCount > 0 && (
          <span className="badge badge-example">{t('stats.includesExamples', { n: s.exampleCount })}</span>
        )}
      </div>
      <div className="score-bars">
        <ScoreBar label={t('stats.difficulty')} value={s.difficulty} hint={t('stats.difficultyHint')} />
        <ScoreBar label={t('stats.clarity')} value={s.clarity} />
        <div className="mini-stats">
          <div>
            <strong>{s.wouldTakeAgainPct}%</strong>
            <span>{t('stats.wouldTakeAgain')}</span>
          </div>
          <div>
            <strong>{t('stats.hoursValue', { h: s.hours })}</strong>
            <span>{t('stats.hoursPerWeek')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
