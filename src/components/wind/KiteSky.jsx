// Home page: courses fly like kites. The better a course is rated, the higher its kite flies.
// The kites lean when the visitor scrolls or moves the pointer across the sky.
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { useLanguage } from '../../i18n/LanguageContext';
import { getStats } from '../../services/stats';
import { Flyer, Kite, KITE_KINDS } from './WindArt';

const REST_ANGLE = 5; // the wind never stops: every kite leans a little
const MAX_ANGLE = 7;
const clamp = (angle) => Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, angle));

function FlyingKite({ course, lift, wind, index }) {
  const { t } = useLanguage();
  const score = getStats(course).overall.toFixed(1);
  // The string turns around the hand holding it. Kites higher up answer more slowly.
  const push = useTransform(wind, (angle) => REST_ANGLE + angle * (1 - lift * 0.3));
  const rotate = useSpring(push, { stiffness: 46 - lift * 18, damping: 5 + (index % 3), mass: 1 });
  const tilt = useTransform(rotate, (angle) => angle * 1.6);

  return (
    <li className="flying-kite" style={{ '--lift': lift }}>
      <motion.div className="kite-line" style={{ rotate }}>
        <svg className="kite-string" viewBox="0 0 20 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M10 0 C17 30 17 68 10 100" />
        </svg>
        <Link
          to={`/courses/${course.id}`}
          className="kite-link"
          aria-label={t('home.kiteItem', { code: course.code, name: course.name, s: score })}
        >
          <motion.span className="kite-fabric" style={{ rotate: tilt }}>
            <Kite kind={KITE_KINDS[index % KITE_KINDS.length]} />
          </motion.span>
          <span className="kite-tag">
            <strong>{score}</strong>
            <span>{course.code}</span>
          </span>
        </Link>
      </motion.div>
      <Flyer index={index} />
    </li>
  );
}

export default function KiteSky({ courses }) {
  const { t } = useLanguage();
  const still = useReducedMotion();
  const wind = useMotionValue(0);
  const calm = useRef(null);
  const { scrollY } = useScroll();
  const speed = useVelocity(scrollY);

  function blow(angle, forMs) {
    if (still) return;
    wind.set(clamp(angle));
    clearTimeout(calm.current);
    calm.current = setTimeout(() => wind.set(0), forMs);
  }

  useMotionValueEvent(speed, 'change', (pixelsPerSecond) => {
    if (Math.abs(pixelsPerSecond) > 40) blow(pixelsPerSecond / 180, 160);
  });

  // One gust when the page opens, then it settles.
  useEffect(() => {
    if (still) return undefined;
    wind.set(MAX_ANGLE);
    calm.current = setTimeout(() => wind.set(0), 700);
    return () => clearTimeout(calm.current);
  }, [still, wind]);

  const scores = courses.map((course) => getStats(course).overall);
  const lowest = Math.min(...scores);
  const range = Math.max(...scores) - lowest;

  return (
    <div className="kite-sky" onPointerMove={(e) => e.pointerType === 'mouse' && blow(e.movementX * 0.6, 180)}>
      <ul className="kites" aria-label={t('home.kiteLabel')}>
        {courses.map((course, i) => (
          <FlyingKite
            key={course.id}
            course={course}
            index={i}
            wind={wind}
            lift={range ? (scores[i] - lowest) / range : 0.5}
          />
        ))}
      </ul>
    </div>
  );
}
