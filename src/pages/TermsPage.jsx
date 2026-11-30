// Terms of Service. The text is in src/i18n/translations.js, under 'terms.'.
// Owner: Thinh
import { useLanguage } from '../i18n/LanguageContext';
import LegalText from '../components/LegalText';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function TermsPage() {
  const { t } = useLanguage();
  useDocumentTitle(t('terms.title'));

  return <LegalText name="terms" sections={13} tone="butter" kite="patch" />;
}
