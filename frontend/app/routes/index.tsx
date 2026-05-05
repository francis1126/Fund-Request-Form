import { createBrowserRouter, Navigate } from 'react-router-dom';
import { LoginPage } from '../components/pages/LoginPage';
import { RegisterPage } from '../components/pages/RegisterPage';
import { DashboardPage } from '../components/pages/DashboardPage';
import { FundRequestFormPage } from '../components/pages/FundRequestFormPage';
import { FundRequestViewPage } from '../components/pages/FundRequestViewPage';
import { ProtectedRoute } from './ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    path: '/dashboard',
    element: <ProtectedRoute><DashboardPage /></ProtectedRoute>,
  },
  {
    path: '/fund-request/new',
    element: <ProtectedRoute><FundRequestFormPage /></ProtectedRoute>,
  },
  {
    path: '/fund-request/edit/:id',
    element: <ProtectedRoute><FundRequestFormPage /></ProtectedRoute>,
  },
  {
    path: '/fund-request/:id',
    element: <ProtectedRoute><FundRequestViewPage /></ProtectedRoute>,
  },
]);
