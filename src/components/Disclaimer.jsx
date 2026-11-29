// "Reviews are personal opinions" notice. Shown on every page that displays ratings.
// Owner: Thinh
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export default function Disclaimer({ compact = false }) {
  const { t } = useLanguage();
  return (
    <aside className={`disclaimer ${compact ? 'compact' : ''}`} role="note">
      <span aria-hidden="true">ℹ️</span>
      <p>
        {compact ? t('disclaimer.short') : t('disclaimer.full')}{' '}
        <Link to="/rules">{t('disclaimer.more')}</Link>
      </p>
    </aside>
  );
}
