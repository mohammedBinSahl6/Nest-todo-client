import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { useIsAuthenticated, LoginForm, RegisterForm } from './features/auth';
import { TodoList } from './features/todos';
import { Layout } from './components/ui/Layout';

/** Protects child routes — redirects to /login when not authenticated */
// eslint-disable-next-line react-refresh/only-export-components
const RequireAuth = () => {
  const isAuthenticated = useIsAuthenticated();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RequireAuth />,
    children: [
      {
        path: '/',
        element: <Layout />,
        children: [
          {
            path: '/',
            element: <TodoList />,
          },
        ],
      },
    ],
  },
  {
    path: '/login',
    element: (
      <div className="flex min-h-screen items-center justify-center p-4 bg-background selection:bg-primary/20">
        <LoginForm />
      </div>
    ),
  },
  {
    path: '/register',
    element: (
      <div className="flex min-h-screen items-center justify-center p-4 bg-background selection:bg-primary/20">
        <RegisterForm />
      </div>
    ),
  },
  {
    path: '*',
    element: <Navigate to="/" />,
  },
]);

