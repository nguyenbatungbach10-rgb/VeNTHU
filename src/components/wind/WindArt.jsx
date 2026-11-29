// The drawings that make VeNTHU look like VeNTHU: kites in Hsinchu's wind, clouds and hills.
// Everything is plain flat SVG. Colours come from styles.css.

const HILL = 'M0 100 V52 C210 4 420 8 660 46 C900 84 1120 90 1390 48 C1660 6 1900 14 2100 50 C2230 72 2320 70 2400 52 V100 Z';
const HILL_BACK = 'M0 100 V30 C240 64 420 82 700 40 C980 -2 1190 6 1480 54 C1770 102 2060 40 2400 12 V100 Z';
const CLOUDS = 'M0 100 V66 C50 22 130 24 168 58 C206 4 326 -4 376 50 C420 24 486 32 512 66 C570 34 640 40 668 70 C716 12 846 0 906 52 C960 26 1030 34 1058 64 C1110 38 1170 42 1200 66 C1250 22 1330 24 1368 58 C1406 4 1526 -4 1576 50 C1620 24 1686 32 1712 66 C1770 34 1840 40 1868 70 C1916 12 2046 0 2106 52 C2160 26 2230 34 2258 64 C2310 38 2370 42 2400 66 V100 Z';
const EDGES = { hill: HILL, 'hill-back': HILL_BACK, clouds: CLOUDS };

// The top edge of a full-width block: hills or clouds that rise out of it.
// Set `color` in CSS to the colour of that block.
export function SkyEdge({ shape = 'hill', className = '' }) {
  return (
    <svg className={`sky-edge ${className}`} viewBox="0 0 2400 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d={EDGES[shape]} fill="currentColor" />
    </svg>
  );
}

export function Cloud({ className = '' }) {
  return (
    <svg className={`cloud ${className}`} viewBox="0 0 220 80" aria-hidden="true">
      <path d="M18 78 C-4 76 0 48 24 50 C24 22 62 14 78 34 C92 -4 152 -2 158 36 C184 26 206 42 200 58 C222 60 220 78 202 78 Z" fill="currentColor" />
    </svg>
  );
}

// tone picks the two fabric colours: 'red' | 'yellow' | 'white' | 'ink' (see .kite-* in styles.css).
// `children` are drawn on top (viewBox 0 0 100 135; the widest point is at y = 50).
export function Kite({ tone = 'red', tail = false, className = '', children }) {
  return (
    <svg className={`kite kite-${tone} ${className}`} viewBox="0 0 100 135" aria-hidden="true">
      {tail && (
        <g className="kite-tail">
          <path d="M50 132 C58 152 82 138 88 156 C94 172 116 162 122 176" />
          <path className="kite-bow" d="M80 138 L94 146 L80 158 L96 160 L88 150 Z" />
          <path className="kite-bow" d="M112 160 L122 170 L106 178 L124 184 L120 172 Z" />
        </g>
      )}
      <path className="kite-body" d="M50 2 L97 50 L50 133 L3 50 Z" />
      <path className="kite-panel" d="M50 133 L20 80 H80 Z" />
      {children}
    </svg>
  );
}

// Logo: a kite with a gust curling across it.
export function BrandMark() {
  return (
    <Kite className="brand-mark">
      <path className="brand-gust" d="M8 58 C26 44 42 66 60 54 C72 45 66 31 56 35 C50 38 53 46 59 44" />
    </Kite>
  );
}

// For empty pages: the string snapped and the kite drifted down onto a hill.
export function LostKite() {
  return (
    <svg className="lost-kite" viewBox="0 0 260 160" aria-hidden="true">
      <path className="lost-gust" d="M6 62 C44 42 72 80 110 58 C136 42 124 20 108 27 C97 32 101 46 112 44" />
      <path className="lost-gust" d="M30 98 C58 84 80 108 112 94" />
      <path className="lost-hill" d="M52 160 C96 118 216 118 260 160 Z" />
      <path className="lost-string" d="M170 134 C150 148 136 126 104 146" />
      <g transform="translate(140 12) rotate(24 50 68) scale(0.86)">
        <path className="kite-body" d="M50 2 L97 50 L50 133 L3 50 Z" />
        <path className="kite-panel" d="M50 133 L20 80 H80 Z" />
      </g>
    </svg>
  );
}
