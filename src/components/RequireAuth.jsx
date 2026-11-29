// Wrap a page with <RequireAuth> to allow only signed-in accounts with a verified email,
// or <RequireAuth adminOnly> to allow only admins.
// Owner: Thinh
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { EmptyState, Loading } from './Feedback';

export default function RequireAuth({ children, adminOnly = false }) {
  const { user, loading, isAdmin } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();

  if (loading) return <Loading />;

  if (!user) {
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?next=${next}`} replace />;
  }

  if (adminOnly) {
    if (isAdmin) return children;
    return (
      <EmptyState icon="🔒" title={t('admin.noAccess')}>
        <p className="muted">{t('admin.noAccessHint')}</p>
      </EmptyState>
    );
  }

  if (!user.emailVerified) return <Navigate to="/verify" replace />;

  return children;
}
