// Privacy Policy. The text is in src/i18n/translations.js, under 'privacy.'.
// Owner: Thinh
import { useLanguage } from '../i18n/LanguageContext';
import LegalText from '../components/LegalText';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function PrivacyPage() {
  const { t } = useLanguage();
  useDocumentTitle(t('privacy.title'));

  return <LegalText name="privacy" sections={11} tone="sky" kite="flute" />;
}
