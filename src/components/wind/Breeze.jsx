// The wind over the home page: clouds drift across the sky, and gusts run past the kites.
// Everything blows left to right, the way the kites lean. The timing is in styles.css (see "breeze").
// Owner: Quang
import { Cloud } from './WindArt';

// Which of the three cloud drawings each cloud uses. Size, height and speed are in styles.css.
const CLOUDS = [2, 1, 3, 1, 2];

// Each gust is three lines side by side. Most of them end in a curl.
const CURL = {
  viewBox: '-90 -90 720 380',
  d: 'M-40 150 C120 60 250 220 430 140 C590 66 560 -60 470 -30 C410 -8 440 62 500 44',
};
const LOOP = {
  viewBox: '-100 80 900 370',
  d: 'M-40 330 C160 230 330 440 560 320 C760 214 706 90 606 124 C544 148 574 224 636 200',
};
const RIPPLE = { viewBox: '-60 0 940 170', d: 'M0 70 C160 0 300 130 470 70 C610 20 720 100 870 44' };
const GUSTS = [CURL, RIPPLE, LOOP, RIPPLE];

export default function Breeze() {
  return (
    <div className="breeze" aria-hidden="true">
      <div className="clouds">
        {CLOUDS.map((shape, i) => (
          <Cloud key={`${shape}-${i}`} shape={shape} className={`drift drift-${i + 1}`} />
        ))}
      </div>
      {GUSTS.map(({ viewBox, d }, i) => (
        <svg key={`${d}-${i}`} className={`gust gust-${i + 1}`} viewBox={viewBox}>
          {[0, 1, 2].map((line) => (
            <path
              key={line}
              d={d}
              pathLength="100"
              transform={`translate(${line * -21} ${line * 15})`}
              style={{ '--strand': line }}
            />
          ))}
        </svg>
      ))}
    </div>
  );
}
