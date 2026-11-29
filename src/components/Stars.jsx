// Rating display (five small kites) and the score kite.
// Owner: Quang

function Kites() {
  return [0, 1, 2, 3, 4].map((n) => (
    <svg key={n} viewBox="0 0 20 26">
      <path d="M10 0L20 10L10 26L0 10Z" />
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

// Dark blue for 4+, yellow for 3+, pale blue below 3, grey when there are no reviews yet.
// No red or green on purpose: a low score is information, not an alarm. The number is always shown.
export function ScoreBadge({ value = 0, count = 0, size = 'md' }) {
  let tone = 'none';
  if (count > 0) tone = value >= 4 ? 'high' : value >= 3 ? 'mid' : 'low';
  return (
    <span className={`score-badge score-${tone} score-badge-${size}`}>
      <span>{count > 0 ? value.toFixed(1) : '–'}</span>
    </span>
  );
}
