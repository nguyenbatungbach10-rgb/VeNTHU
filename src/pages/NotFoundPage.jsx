// Owner: Thinh
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { EmptyState } from '../components/Feedback';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  const { t } = useLanguage();
  useDocumentTitle(t('notFound.title'));
  return (
    <EmptyState title={t('notFound.title')}>
      <p className="muted">{t('notFound.text')}</p>
      <Link className="btn btn-primary" to="/">{t('notFound.home')}</Link>
    </EmptyState>
  );
}
