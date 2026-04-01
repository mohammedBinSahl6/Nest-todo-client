import { useSignOut, useAuthUser } from '../../features/auth';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, Layout as LayoutIcon, User } from 'lucide-react';

export const Navbar = () => {
  const signOut = useSignOut();
  const auth = useAuthUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    signOut();
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-xl border-b border-white/5 px-4 h-16 flex items-center justify-between">
      <div className="flex items-center space-x-2 px-2 hover:opacity-80 transition-opacity">
        <Link to="/" className="flex items-center space-x-2">
          <div className="p-1.5 rounded-lg bg-gradient-to-tr from-primary to-blue-300">
            <LayoutIcon className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">
            ZenTodo
          </span>
        </Link>
      </div>

      {auth && (
        <div className="flex items-center space-x-6 pr-2">
          <div className="hidden sm:flex items-center space-x-2 text-xs font-semibold text-muted-foreground uppercase tracking-widest bg-secondary/50 py-1.5 px-3 rounded-full border border-white/5">
            <User className="h-3 w-3" />
            <span>{auth.email}</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 text-sm font-semibold text-muted-foreground hover:text-destructive transition-all duration-300 px-4 py-2 rounded-lg hover:bg-destructive/10 group"
          >
            <LogOut className="h-4 w-4 transform group-hover:-translate-x-1 transition-transform" />
            <span>Logout</span>
          </button>
        </div>
      )}
    </nav>
  );
};
