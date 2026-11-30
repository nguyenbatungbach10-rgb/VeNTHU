// Coloured tag chips. Accepts ['clear_lectures', ...] or [{ id: 'clear_lectures', count: 3 }, ...]
// Owner: Quang
import { TAGS } from '../data/constants';
import { useLanguage } from '../i18n/LanguageContext';

export default function TagList({ tags = [], showCounts = false }) {
  const { pick } = useLanguage();
  // Saved reviews and averages can still hold tags we no longer use.
  const known = tags.filter((tag) => TAGS[typeof tag === 'string' ? tag : tag.id]);
  if (!known.length) return null;
  return (
    <ul className="tag-list">
      {known.map((tag) => {
        const id = typeof tag === 'string' ? tag : tag.id;
        const info = TAGS[id];
        return (
          <li key={id} className={`chip chip-${info.tone}`}>
            {pick(info)}
            {showCounts && tag.count ? <span className="chip-count">×{tag.count}</span> : null}
          </li>
        );
      })}
    </ul>
  );
}
