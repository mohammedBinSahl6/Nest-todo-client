import { Navigate, Outlet } from 'react-router-dom';
import { useIsAuthenticated } from '../../features/auth';

/** Protects child routes — redirects to /login when not authenticated */
export const RequireAuth = () => {
  const isAuthenticated = useIsAuthenticated();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};
