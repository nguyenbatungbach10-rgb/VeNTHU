// The coast at Nanliao, printed in layers: sky, then the sun or the moon, then hills and sea in front.
// When the theme changes, the old one climbs out of the sky first. Then the new one rises from the sea.
// Owner: Quang
import { useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import useTheme from '../../hooks/useTheme';
import sun from '../../assets/art/sun.svg';
import moon from '../../assets/art/moon.svg';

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
        <span className="shore-layer shore-coast" />
      </div>
    </div>
  );
}
