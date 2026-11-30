// All the pages of the site and their web addresses.
// Owner: Thinh (each page file is owned by whoever is listed at the top of it)
import { lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { isFirebaseConfigured } from './firebase';
import Layout from './components/Layout';
import RequireAuth from './components/RequireAuth';
import RulesNotice from './components/RulesNotice';

import HomePage from './pages/HomePage';
import SetupNeededPage from './pages/SetupNeededPage';

// The other pages are downloaded only when someone opens them, so the first visit is faster
// (for example, visitors never download the admin tools and the demo data).
// While a page downloads, Layout shows a spinner (the <Suspense> around <Outlet />).
const BrowsePage = lazy(() => import('./pages/BrowsePage'));
const ProfessorPage = lazy(() => import('./pages/ProfessorPage'));
const CoursePage = lazy(() => import('./pages/CoursePage'));
const WriteReviewPage = lazy(() => import('./pages/WriteReviewPage'));
const ForumPage = lazy(() => import('./pages/ForumPage'));
const NewThreadPage = lazy(() => import('./pages/NewThreadPage'));
const ThreadPage = lazy(() => import('./pages/ThreadPage'));
const RulesPage = lazy(() => import('./pages/RulesPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const VerifyEmailPage = lazy(() => import('./pages/VerifyEmailPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const AccountPage = lazy(() => import('./pages/AccountPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export default function App() {
  if (!isFirebaseConfigured) return <SetupNeededPage />;

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="browse" element={<BrowsePage />} />
          <Route path="professors/:professorId" element={<ProfessorPage />} />
          <Route path="courses/:courseId" element={<CoursePage />} />
          <Route
            path="write"
            element={
              <RequireAuth>
                <WriteReviewPage />
              </RequireAuth>
            }
          />
          <Route path="forum" element={<ForumPage />} />
          <Route
            path="forum/new"
            element={
              <RequireAuth>
                <NewThreadPage />
              </RequireAuth>
            }
          />
          <Route path="forum/:threadId" element={<ThreadPage />} />
          <Route
            path="account"
            element={
              <RequireAuth>
                <AccountPage />
              </RequireAuth>
            }
          />
          <Route path="rules" element={<RulesPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="verify" element={<VerifyEmailPage />} />
          <Route
            path="admin"
            element={
              <RequireAuth adminOnly>
                <AdminPage />
              </RequireAuth>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      {/* First visit: the posting rules and what happens when they are broken. */}
      <RulesNotice />
    </BrowserRouter>
  );
}
