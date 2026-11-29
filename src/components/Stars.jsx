// Star rating display and the coloured score square.
// Owner: Quang

export default function Stars({ value = 0, max = 5, size = 'md' }) {
  const percent = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <span className={`stars stars-${size}`} role="img" aria-label={`${value} / ${max}`}>
      <span className="stars-empty" aria-hidden="true">★★★★★</span>
      <span className="stars-fill" style={{ width: `${percent}%` }} aria-hidden="true">★★★★★</span>
    </span>
  );
}

// Green for 4+, amber for 3+, red below 3, grey when there are no reviews yet.
export function ScoreBadge({ value = 0, count = 0, size = 'md' }) {
  let tone = 'none';
  if (count > 0) tone = value >= 4 ? 'high' : value >= 3 ? 'mid' : 'low';
  return (
    <span className={`score-badge score-${tone} score-badge-${size}`}>
      {count > 0 ? value.toFixed(1) : '–'}
    </span>
  );
}
