// The few icons the site needs, drawn with the same blunt corners as the rest of the artwork.
// Icons are always decoration: put the meaning in text (or an sr-only span) next to them.
const PATHS = {
  menu: 'M3 6h18M3 12h13M3 18h18',
  close: 'M5 5l14 14M19 5L5 19',
  check: 'M4 13l5 5L20 6',
  lock: 'M5 11h14v10H5zM8 11V7l2-4h4l2 4v4',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
};

export default function Icon({ name, className = '' }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name]} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="bevel" />
    </svg>
  );
}
