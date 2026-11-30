// Home page: courses fly like kites. The better a course is rated, the higher its kite flies.
// All the kites lean when a gust passes or the visitor scrolls. Pointing at a kite moves only that one.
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
const GUST_EVERY = [5000, 9000]; // a gust comes by itself after 5 to 9 seconds
const MAX_NUDGE = 4; // small enough that the kite stays under the pointer and can be clicked
const clamp = (angle, max = MAX_ANGLE) => Math.max(-max, Math.min(max, angle));

function FlyingKite({ course, lift, wind, index, still }) {
  const { t } = useLanguage();
  const score = getStats(course).overall.toFixed(1);
  // The string turns around the hand holding it. Kites higher up answer more slowly.
  // wind moves every kite, nudge moves only this one.
  const nudge = useMotionValue(0);
  const release = useRef(null);
  const push = useTransform([wind, nudge], ([gust, own]) => REST_ANGLE + (gust + own) * (1 - lift * 0.3));
  const rotate = useSpring(push, { stiffness: 46 - lift * 18, damping: 5 + (index % 3), mass: 1 });
  const tilt = useTransform(rotate, (angle) => angle * 1.6);

  useEffect(() => () => clearTimeout(release.current), []);

  function pushKite(angle, forMs) {
    nudge.set(angle);
    clearTimeout(release.current);
    release.current = setTimeout(() => nudge.set(0), forMs);
  }

  function handleEnter(event) {
    if (still || event.pointerType !== 'mouse') return;
    // Only a calm kite gets the first push. One swinging back under the pointer would never settle.
    const calm = Math.abs(rotate.get() - REST_ANGLE) < 0.5 && Math.abs(rotate.getVelocity()) < 2;
    if (calm) pushKite(event.movementX < 0 ? -MAX_NUDGE : MAX_NUDGE, 260);
  }

  function handleMove(event) {
    if (still || event.pointerType !== 'mouse') return;
    const angle = clamp(event.movementX * 0.6, MAX_NUDGE);
    // A slow movement must not cut a stronger push short.
    if (angle !== 0 && Math.abs(angle) >= Math.abs(nudge.get())) pushKite(angle, 180);
  }

  return (
    <li className="flying-kite" style={{ '--lift': lift }}>
      <motion.div className="kite-line" style={{ rotate }}>
        <svg className="kite-string" viewBox="0 0 20 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M10 0 C17 30 17 68 10 100" />
        </svg>
        <Link
          to={`/courses/${course.id}`}
          className="kite-link"
          onPointerEnter={handleEnter}
          onPointerMove={handleMove}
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
  const sky = useRef(null);
  const inView = useRef(true);
  const { scrollY } = useScroll();
  const speed = useVelocity(scrollY);

  function blow(angle, forMs) {
    if (still) return;
    wind.set(clamp(angle));
    clearTimeout(calm.current);
    calm.current = setTimeout(() => wind.set(0), forMs);
  }

  useMotionValueEvent(speed, 'change', (pixelsPerSecond) => {
    // Off screen, nobody sees the kites swing, so the page saves the work.
    if (inView.current && Math.abs(pixelsPerSecond) > 40) blow(pixelsPerSecond / 180, 160);
  });

  // One gust when the page opens, then another every few seconds. No gust comes while the kites
  // are off screen or one is focused, or while the pointer is among them: then only the kite
  // under the pointer should move.
  useEffect(() => {
    if (still) return undefined;
    let next;
    function gust(angle) {
      wind.set(angle);
      clearTimeout(calm.current);
      calm.current = setTimeout(() => wind.set(0), 700);
    }
    function waitForGust() {
      const [min, max] = GUST_EVERY;
      next = setTimeout(() => {
        const busy = sky.current?.matches(':hover, :has(:focus-visible)');
        if (inView.current && !busy) gust(MAX_ANGLE * (0.5 + Math.random() * 0.5));
        waitForGust();
      }, min + Math.random() * (max - min));
    }
    gust(MAX_ANGLE);
    waitForGust();
    return () => {
      clearTimeout(next);
      clearTimeout(calm.current);
    };
  }, [still, wind]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
    });
    observer.observe(sky.current);
    return () => observer.disconnect();
  }, []);

  const scores = courses.map((course) => getStats(course).overall);
  const lowest = Math.min(...scores);
  const range = Math.max(...scores) - lowest;

  return (
    <div className="kite-sky" ref={sky}>
      <ul className="kites" aria-label={t('home.kiteLabel')}>
        {courses.map((course, i) => (
          <FlyingKite
            key={course.id}
            course={course}
            index={i}
            wind={wind}
            still={still}
            lift={range ? (scores[i] - lowest) / range : 0.5}
          />
        ))}
      </ul>
    </div>
  );
}
