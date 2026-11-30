// The drawings that make VENTHU look like VENTHU: block-printed kites over Hsinchu's windy coast.
// The artwork itself is in src/assets/art (SVG files: open them in Figma, Illustrator or Inkscape).
// Scenery with a day and a night version is set in styles.css (see "artwork"). Shore.jsx draws the coast.
import butterfly from '../../assets/art/kite-butterfly.svg';
import fish from '../../assets/art/kite-fish.svg';
import flute from '../../assets/art/kite-flute.svg';
import patch from '../../assets/art/kite-patch.svg';
import swallow from '../../assets/art/kite-swallow.svg';
import flyer1 from '../../assets/art/flyer-1.svg';
import flyer2 from '../../assets/art/flyer-2.svg';
import flyer3 from '../../assets/art/flyer-3.svg';
import flyer4 from '../../assets/art/flyer-4.svg';
import flyer5 from '../../assets/art/flyer-5.svg';
import reel from '../../assets/art/spot-reel.svg';
import compare from '../../assets/art/spot-compare.svg';
import note from '../../assets/art/spot-note.svg';
import mound from '../../assets/art/mound.svg';
import logo from '../../assets/art/logo.svg';
import { SITE_NAME } from '../../config';

// 'flute' is the Vietnamese "diều sáo": it hums through its bamboo pipes.
const KITES = { flute, swallow, fish, patch, butterfly };
const FLYERS = [flyer1, flyer2, flyer3, flyer4, flyer5];
const SPOTS = { reel, compare, note };

export const KITE_KINDS = ['flute', 'swallow', 'patch', 'fish', 'butterfly'];

export function Kite({ kind = 'swallow', className = '' }) {
  return <img className={`kite ${className}`} src={KITES[kind]} width="300" height="380" alt="" draggable="false" />;
}

// A student holding a string. The raised hand is the point the string turns around.
export function Flyer({ index = 0 }) {
  return <img className="flyer" src={FLYERS[index % FLYERS.length]} width="90" height="140" alt="" draggable="false" />;
}

// Small drawings for the three steps on the home page: 'reel' | 'compare' | 'note'.
export function Spot({ name }) {
  return <img className="spot" src={SPOTS[name]} width="150" height="120" alt="" />;
}

// The top edge of a full-width block: 'bank' (grass) or 'waves' (sea).
export function SkyEdge({ shape = 'bank' }) {
  return <span className={`sky-edge edge-${shape}`} aria-hidden="true" />;
}

// shape: 1 | 2 (long) | 3 (small)
export function Cloud({ shape = 1, className = '' }) {
  return <span className={`cloud cloud-${shape} ${className}`} aria-hidden="true" />;
}

// A piece of kite cloth. Every department has its own print (see .cloth-* in styles.css).
export function Cloth({ departmentId, className = '' }) {
  return <span className={`cloth cloth-${departmentId} ${className}`} aria-hidden="true" />;
}

// The coloured strip behind a page title. tone: 'rose' | 'gold' | 'butter' | 'sky'.
// With a departmentId the strip is hemmed in that department's cloth, otherwise in the woven hem.
export function PageBand({ tone = 'sky', kite, departmentId, children }) {
  return (
    <div className={`page-band band-${tone}`}>
      {kite && <Kite kind={kite} />}
      <div className="page-band-text">{children}</div>
      {departmentId
        ? <Cloth departmentId={departmentId} className="page-band-hem" />
        : <span className="page-band-hem" aria-hidden="true" />}
    </div>
  );
}

// Logo: two sails make the V, and the tail curls like a gust.
export function BrandMark() {
  return <img className="brand-mark" src={logo} width="100" height="100" alt="" />;
}

// The name beside the logo and in the footer. VENT is red, because this is where students come to vent.
export function BrandName() {
  return <span><span className="brand-vent">{SITE_NAME.slice(0, 4)}</span>{SITE_NAME.slice(4)}</span>;
}

// For empty pages: the string snapped and the kite came down on the grass.
export function LostKite() {
  return (
    <span className="lost-kite" aria-hidden="true">
      <Kite kind="patch" />
      <img className="lost-mound" src={mound} width="300" height="90" alt="" />
    </span>
  );
}
