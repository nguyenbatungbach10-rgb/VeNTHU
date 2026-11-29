// Small shared building blocks: loading spinner, empty state and alert box.
// Owner: Thinh
import { useLanguage } from '../i18n/LanguageContext';

export function Loading({ label }) {
  const { t } = useLanguage();
  return (
    <div className="loading" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span>{label || t('common.loading')}</span>
    </div>
  );
}

export function EmptyState({ icon = '🔍', title, children }) {
  return (
    <div className="empty-state">
      <div className="empty-icon" aria-hidden="true">{icon}</div>
      {title && <h2>{title}</h2>}
      {children}
    </div>
  );
}

// type: 'info' | 'success' | 'warning' | 'error'
export function Alert({ type = 'info', children }) {
  return (
    <div className={`alert alert-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  );
}
