// All the pages of the site and their web addresses.
// Owner: Thinh (each page file is owned by whoever is listed at the top of it)
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { isFirebaseConfigured } from './firebase';
import Layout from './components/Layout';
import RequireAuth from './components/RequireAuth';

import HomePage from './pages/HomePage';
import BrowsePage from './pages/BrowsePage';
import ProfessorPage from './pages/ProfessorPage';
import CoursePage from './pages/CoursePage';
import WriteReviewPage from './pages/WriteReviewPage';
import ForumPage from './pages/ForumPage';
import NewThreadPage from './pages/NewThreadPage';
import ThreadPage from './pages/ThreadPage';
import RulesPage from './pages/RulesPage';
import LoginPage from './pages/LoginPage';
import VerifyEmailPage from './pages/VerifyEmailPage';
import AdminPage from './pages/AdminPage';
import AccountPage from './pages/AccountPage';
import NotFoundPage from './pages/NotFoundPage';
import SetupNeededPage from './pages/SetupNeededPage';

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
    </BrowserRouter>
  );
}
