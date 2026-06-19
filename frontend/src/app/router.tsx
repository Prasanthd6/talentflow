import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { AuthLayout } from '@/components/templates/AuthLayout';
import { DashboardLayout } from '@/components/templates/DashboardLayout';
import { ProtectedRoute } from '@/components/shared/ProtectedRoute';
import { PublicRoute } from '@/components/shared/PublicRoute';
import { NotFoundPage } from '@/components/shared/NotFoundPage';

const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'));
const RegisterPage = lazy(() => import('@/features/auth/pages/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('@/features/auth/pages/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('@/features/auth/pages/ResetPasswordPage'));
const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage'));
const CandidatesPage = lazy(() => import('@/features/candidates/pages/CandidatesPage'));
const JobsPage = lazy(() => import('@/features/jobs/pages/JobsPage'));
const AssessmentsPage = lazy(() => import('@/features/assessments/pages/AssessmentsPage'));
const InterviewsPage = lazy(() => import('@/features/interviews/pages/InterviewsPage'));
const SettingsPage = lazy(() => import('@/features/settings/pages/SettingsPage'));

function PageLoader() {
  return (
    <div className="flex min-h-[200px] items-center justify-center">
      <Loader2 className="h-6 w-6 animate-spin text-primary" />
    </div>
  );
}

function LazyPage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: '/login', element: <LazyPage><LoginPage /></LazyPage> },
          { path: '/register', element: <LazyPage><RegisterPage /></LazyPage> },
          { path: '/forgot-password', element: <LazyPage><ForgotPasswordPage /></LazyPage> },
          { path: '/reset-password/:token', element: <LazyPage><ResetPasswordPage /></LazyPage> },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: '/dashboard', element: <LazyPage><DashboardPage /></LazyPage> },
          { path: '/candidates', element: <LazyPage><CandidatesPage /></LazyPage> },
          { path: '/jobs', element: <LazyPage><JobsPage /></LazyPage> },
          { path: '/assessments', element: <LazyPage><AssessmentsPage /></LazyPage> },
          { path: '/interviews', element: <LazyPage><InterviewsPage /></LazyPage> },
          { path: '/settings', element: <LazyPage><SettingsPage /></LazyPage> },
        ],
      },
    ],
  },
  { path: '/', element: <Navigate to="/dashboard" replace /> },
  { path: '*', element: <LazyPage><NotFoundPage /></LazyPage> },
]);
