import { useRegisterForm } from '../hooks/useRegisterForm';
import { Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';

export const RegisterForm = () => {
  const { email, setEmail, password, setPassword, isLoading, error, handleRegister } = useRegisterForm();

  return (
    <div className="flex w-full max-w-sm flex-col space-y-6 rounded-2xl bg-secondary/30 p-8 shadow-xl backdrop-blur-md border border-border">
      <div className="flex flex-col space-y-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Create account</h1>
        <p className="text-sm text-muted-foreground">Sign up for a new account to get started</p>
      </div>

      <form onSubmit={handleRegister} className="flex flex-col space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200"
            placeholder="m@example.com"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200"
          />
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 transition-colors duration-200 shadow-md transform hover:scale-[1.02]"
        >
          {isLoading ? (
            <span className="animate-pulse">Creating account...</span>
          ) : (
            <>
              <UserPlus className="mr-2 h-4 w-4" /> Sign Up
            </>
          )}
        </button>
      </form>
      
      <div className="text-center text-sm text-muted-foreground mt-4">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-primary hover:underline transition-all">
          Sign in
        </Link>
      </div>
    </div>
  );
};
