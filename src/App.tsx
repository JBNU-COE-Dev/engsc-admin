import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { Layout } from '@/components/layout/Layout';
import { LoginPage } from '@/modules/auth/LoginPage';
import { ChangePasswordPage } from '@/modules/auth/ChangePasswordPage';
import { NoticeListPage } from '@/modules/notices/NoticeListPage';
import { NoticeFormPage } from '@/modules/notices/NoticeFormPage';
import { ResourceUploadPage } from '@/modules/resources/ResourceUploadPage';
import { PledgeProgressPage } from '@/modules/pledge/PledgeProgressPage';
import { ActivityListPage } from '@/modules/activities/ActivityListPage';
import { ActivityFormPage } from '@/modules/activities/ActivityFormPage';
import { CalendarListPage } from '@/modules/calendar/CalendarListPage';
import { CalendarFormPage } from '@/modules/calendar/CalendarFormPage';
import { UserListPage } from '@/modules/users/UserListPage';
import { UserDetailPage } from '@/modules/users/UserDetailPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename="/admin">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/password"
            element={
              <ProtectedRoute>
                <Layout>
                  <ChangePasswordPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/notices"
            element={
              <ProtectedRoute>
                <Layout>
                  <NoticeListPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/notices/new"
            element={
              <ProtectedRoute>
                <Layout>
                  <NoticeFormPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/notices/:id/edit"
            element={
              <ProtectedRoute>
                <Layout>
                  <NoticeFormPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/resources"
            element={
              <ProtectedRoute>
                <Layout>
                  <ResourceUploadPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/pledge"
            element={
              <ProtectedRoute>
                <Layout>
                  <PledgeProgressPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/activities"
            element={
              <ProtectedRoute>
                <Layout>
                  <ActivityListPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/activities/new"
            element={
              <ProtectedRoute>
                <Layout>
                  <ActivityFormPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/activities/:id/edit"
            element={
              <ProtectedRoute>
                <Layout>
                  <ActivityFormPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/calendar"
            element={
              <ProtectedRoute>
                <Layout>
                  <CalendarListPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/calendar/new"
            element={
              <ProtectedRoute>
                <Layout>
                  <CalendarFormPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/calendar/:id/edit"
            element={
              <ProtectedRoute>
                <Layout>
                  <CalendarFormPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/users"
            element={
              <ProtectedRoute>
                <Layout>
                  <UserListPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/users/:id"
            element={
              <ProtectedRoute>
                <Layout>
                  <UserDetailPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/notices" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
