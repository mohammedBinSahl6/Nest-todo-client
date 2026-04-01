/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { AuthUser } from './auth.types';

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
}

interface SignInParams {
  auth: {
    token: string;
    type: string;
  };
  userState?: AuthUser;
}

interface AuthContextType extends AuthState {
  signIn: (params: SignInParams) => boolean;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_TOKEN_KEY = '_auth_token';
const AUTH_USER_KEY = '_auth_user';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(localStorage.getItem(AUTH_TOKEN_KEY));
  const [user, setUser] = useState<AuthUser | null>(() => {
    const savedUser = localStorage.getItem(AUTH_USER_KEY);
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const isAuthenticated = !!token;

  const signIn = useCallback(({ auth, userState }: SignInParams) => {
    try {
      localStorage.setItem(AUTH_TOKEN_KEY, auth.token);
      if (userState) {
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(userState));
      }
      setToken(auth.token);
      setUser(userState || null);
      return true;
    } catch (error) {
      console.error('SignIn error:', error);
      return false;
    }
  }, []);

  const signOut = useCallback(() => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
    setToken(null);
    setUser(null);
  }, []);

  // Sync state between tabs
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === AUTH_TOKEN_KEY) {
        setToken(e.newValue);
      }
      if (e.key === AUTH_USER_KEY) {
        setUser(e.newValue ? JSON.parse(e.newValue) : null);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <AuthContext.Provider value={{ token, user, isAuthenticated, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Improved hooks that return values directly
export const useIsAuthenticated = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated;
};

export const useSignIn = () => {
  const { signIn } = useAuth();
  return signIn;
};

export const useSignOut = () => {
  const { signOut } = useAuth();
  return signOut;
};

export const useAuthUser = () => {
  const { user } = useAuth();
  return user;
};

export const useAuthHeader = () => {
  const { token } = useAuth();
  return token ? `Bearer ${token}` : '';
};
