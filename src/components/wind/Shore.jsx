// The coast at Nanliao, printed in layers: sky, the sun or the moon, hills, wind turbines, then the sea.
// The turbines turn, the waves roll, and the boats sail across and come round again. Their timing is in styles.css (see "shore").
// When the theme changes, the old one climbs out of the sky first. Then the new one rises from the sea.
// Owner: Quang
import { useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import useTheme from '../../hooks/useTheme';
import sun from '../../assets/art/sun.svg';
import moon from '../../assets/art/moon.svg';
import glint1 from '../../assets/art/glint-1.svg';
import glint2 from '../../assets/art/glint-2.svg';

// "below" is how far down each one starts, so the sea hides all of it.
const DISCS = {
  light: { name: 'sun', src: sun, below: '85%' },
  dark: { name: 'moon', src: moon, below: '145%' },
};

const DISC_MOVES = {
  below: ({ below }) => ({ y: below, x: '-14%' }),
  up: { y: '0%', x: '0%', transition: { duration: 1.05, ease: [0.16, 0.84, 0.3, 1] } },
  // All the way past the top of the picture, however tall it is on this screen.
  gone: ({ height }) => ({ y: -height, x: height * 0.1, transition: { duration: 0.8, ease: [0.55, 0, 0.8, 0.5] } }),
};

// x is the mast, hub is the height of its top, both measured on the 2400 x 1100 print.
// turn is how many seconds one full turn takes, and start is how far round (in degrees) it begins.
const TURBINES = [
  { x: 1150, hub: 630, width: 194, turn: 17, start: 10 },
  { x: 1545, hub: 670, width: 153, turn: 13, start: 45 },
  { x: 1690, hub: 615, width: 210, turn: 19, start: 80 },
  { x: 1875, hub: 655, width: 169, turn: 15, start: 25 },
  { x: 2230, hub: 635, width: 189, turn: 18, start: 100 },
];

const turbineStyle = ({ x, hub, width, turn, start }) => ({
  left: `${(x / 2400) * 100}%`,
  top: `${(hub / 1100) * 100}%`,
  width: `${(width / 2400) * 100}%`,
  rotate: `${start}deg`,
  '--turn': `${turn}s`,
});

export default function Shore() {
  const { theme } = useTheme();
  const ref = useRef(null);
  const disc = DISCS[theme];
  const custom = { below: disc.below, height: ref.current?.offsetHeight || 1200 };

  return (
    <div className="shore" ref={ref} aria-hidden="true">
      <div className="shore-print">
        <span className="shore-layer shore-sky" />
        <AnimatePresence mode="wait" initial={false} custom={custom}>
          <motion.img
            key={disc.name}
            className={`shore-disc shore-${disc.name}`}
            src={disc.src}
            alt=""
            draggable="false"
            custom={custom}
            variants={DISC_MOVES}
            initial="below"
            animate="up"
            exit="gone"
          />
        </AnimatePresence>
        <span className="shore-layer shore-hills" />
        {TURBINES.map((turbine) => (
          <span key={turbine.x} className="shore-rotor" style={turbineStyle(turbine)}>
            <span className="shore-piece" />
          </span>
        ))}
        <span className="shore-layer shore-sea" />
        <span className="shore-swell swell-1" />
        {/* boat-2 is further out, so it comes first: boat-1 passes in front of it */}
        <span className="shore-piece shore-boat boat-2" />
        <span className="shore-piece shore-boat boat-1" />
        <span className="shore-swell swell-2" />
        <span className="shore-swell swell-3" />
        <img className="shore-glint glint-1" src={glint1} alt="" draggable="false" />
        <img className="shore-glint glint-2" src={glint2} alt="" draggable="false" />
      </div>
    </div>
  );
}
