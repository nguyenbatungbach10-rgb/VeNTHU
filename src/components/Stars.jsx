// Rating display (five small kites) and the score kite.
// Owner: Quang
import { hasEnoughReviews } from '../services/stats';

function Kites() {
  return [0, 1, 2, 3, 4].map((n) => (
    <svg key={n} viewBox="0 0 22 30">
      <path className="stars-tail" d="M11 21.5c-3.4 2.2 3 3.2.4 5.2-.9.8-2 .9-2.6 2" />
      <path d="M10.6.8c1.8 3.6 5.6 6 10.3 7.5-4.5 3.3-7.8 8-9.9 13.8C8.9 16.3 5.7 11.5 1 8.6 5.6 6.9 8.8 4.4 10.6.8z" />
      <path className="stars-fold" d="M10.6.8c1.8 3.6 5.6 6 10.3 7.5-4.5 3.3-7.8 8-9.9 13.8z" />
    </svg>
  ));
}

export default function Stars({ value = 0, max = 5, size = 'md' }) {
  const percent = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <span className={`stars stars-${size}`} role="img" aria-label={`${value} / ${max}`}>
      <span className="stars-empty" aria-hidden="true"><Kites /></span>
      <span className="stars-fill" style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }} aria-hidden="true"><Kites /></span>
    </span>
  );
}

// A blue kite for 4+, yellow for 3+, pink below 3, grey when there are not enough reviews yet.
// No warning colours on purpose: a low score is information, not an alarm. The number is always shown.
export function scoreTone(value, count = 1) {
  if (!count) return 'none';
  return value >= 4 ? 'high' : value >= 3 ? 'mid' : 'low';
}

export function ScoreBadge({ value = 0, count = 0, size = 'md' }) {
  const shown = hasEnoughReviews({ count });
  return (
    <span className={`score-badge score-${scoreTone(value, shown ? count : 0)} score-badge-${size}`}>
      <span>{shown ? value.toFixed(1) : '–'}</span>
    </span>
  );
}
