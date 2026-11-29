// Owner: Thinh
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { EmptyState } from '../components/Feedback';

export default function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <EmptyState icon="🧭" title={t('notFound.title')}>
      <p className="muted">{t('notFound.text')}</p>
      <Link className="btn btn-primary" to="/">{t('notFound.home')}</Link>
    </EmptyState>
  );
}
