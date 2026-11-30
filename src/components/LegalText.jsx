// Shows the Privacy Policy or the Terms of Service from translations.js.
// The text uses a few marks: **bold**, [link](/page), "- " and "1. " lists, and "  - " for a list inside a list.
// Owner: Thinh
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, SITE_NAME } from '../config';
import { useLanguage } from '../i18n/LanguageContext';
import { PageBand } from './wind/WindArt';

const BULLET = /^- /;
const NUMBER = /^\d+\. /;

// **bold** and [links](/page) inside one line. newTab keeps a half-filled form open.
export function InlineText({ text, newTab = false }) {
  return text.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/).map((part, i) => {
    const link = part.match(/^\[(.+)\]\((.+)\)$/);
    if (link) return <Link key={i} to={link[2]} target={newTab ? '_blank' : undefined}>{link[1]}</Link>;
    if (!part.startsWith('**')) return part;
    const bold = part.slice(2, -2);
    return <strong key={i}>{bold === CONTACT_EMAIL ? <a href={`mailto:${bold}`}>{bold}</a> : bold}</strong>;
  });
}

// Groups lines into paragraphs and lists. Indented lines belong to the list item above them.
function Blocks({ lines }) {
  const blocks = [];
  lines.filter(Boolean).forEach((line) => {
    const last = blocks[blocks.length - 1];
    if (line.startsWith('  ')) {
      last.items[last.items.length - 1].inner.push(line.slice(2));
      return;
    }
    const type = BULLET.test(line) ? 'ul' : NUMBER.test(line) ? 'ol' : 'p';
    const item = { text: type === 'p' ? line : line.replace(type === 'ul' ? BULLET : NUMBER, ''), inner: [] };
    if (type !== 'p' && last?.type === type) last.items.push(item);
    else blocks.push({ type, items: [item] });
  });

  return blocks.map(({ type: Tag, items }, i) => {
    if (Tag === 'p') return <p key={i}><InlineText text={items[0].text} /></p>;
    return (
      <Tag key={i}>
        {items.map((item) => (
          <li key={item.text}>
            <InlineText text={item.text} />
            {item.inner.length > 0 && <Blocks lines={item.inner} />}
          </li>
        ))}
      </Tag>
    );
  });
}

export default function LegalText({ name, sections, tone, kite }) {
  const { t } = useLanguage();
  const vars = { site: SITE_NAME, email: CONTACT_EMAIL };

  return (
    <article className="prose legal">
      <PageBand tone={tone} kite={kite}>
        <h1>{t(`${name}.title`)}</h1>
        <p>{t(`${name}.updated`)}</p>
      </PageBand>
      {Array.from({ length: sections }, (_, i) => i + 1).map((n) => (
        <section key={n}>
          <h2>{t(`${name}.${n}.title`, vars)}</h2>
          <Blocks lines={t(`${name}.${n}.text`, vars).split('\n')} />
        </section>
      ))}
    </article>
  );
}
