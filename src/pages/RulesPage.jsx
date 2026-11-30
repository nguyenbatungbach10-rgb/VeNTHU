// Posting rules, disclaimer, privacy and moderation explained in plain words.
// Owner: Thinh
import { useLanguage } from '../i18n/LanguageContext';
import { CONTACT_EMAIL, SITE_NAME } from '../config';
import { InlineText } from '../components/LegalText';
import { PageBand } from '../components/wind/WindArt';
import useDocumentTitle from '../hooks/useDocumentTitle';

const DO_RULES = ['rules.do1', 'rules.do2', 'rules.do3', 'rules.do4'];
const DONT_RULES = ['rules.dont1', 'rules.dont2', 'rules.dont3', 'rules.dont4', 'rules.dont5', 'rules.dont6'];
const STEPS = ['rules.step1', 'rules.step2', 'rules.step3', 'rules.step4'];
const FORUM_RULES = ['rules.forum1', 'rules.forum2', 'rules.forum3'];

export default function RulesPage() {
  const { t } = useLanguage();
  useDocumentTitle(t('nav.rules'));

  return (
    <article className="prose">
      <PageBand tone="butter" kite="patch">
        <h1>{t('rules.title', { site: SITE_NAME })}</h1>
      </PageBand>

      <section className="card highlight-card">
        <h2>{t('rules.disclaimerTitle')}</h2>
        <p>{t('disclaimer.full')}</p>
        <p>{t('rules.disclaimerMore')}</p>
      </section>

      <section>
        <h2>{t('rules.postingTitle')}</h2>
        <div className="grid two">
          <div className="card">
            <h3>{t('rules.doTitle')}</h3>
            <ul>{DO_RULES.map((key) => <li key={key}>{t(key)}</li>)}</ul>
          </div>
          <div className="card">
            <h3>{t('rules.dontTitle')}</h3>
            <ul>{DONT_RULES.map((key) => <li key={key}>{t(key)}</li>)}</ul>
          </div>
        </div>
      </section>

      <section>
        <h2>{t('rules.flowTitle')}</h2>
        <ol className="steps">{STEPS.map((key) => <li key={key}>{t(key)}</li>)}</ol>
      </section>

      <section>
        <h2>{t('rules.forumTitle')}</h2>
        <ul>{FORUM_RULES.map((key) => <li key={key}>{t(key)}</li>)}</ul>
      </section>

      <section>
        <h2>{t('rules.privacyTitle')}</h2>
        <ul>
          <li>{t('rules.privacy1')}</li>
          <li>{t('rules.privacy2')}</li>
          <li>{t('rules.privacy4')}</li>
          <li>{t('rules.privacy3')}</li>
        </ul>
        <p><InlineText text={t('rules.legal')} /></p>
      </section>

      <section>
        <h2>{t('rules.contactTitle')}</h2>
        <p>
          {t('rules.contactText')} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </section>
    </article>
  );
}
