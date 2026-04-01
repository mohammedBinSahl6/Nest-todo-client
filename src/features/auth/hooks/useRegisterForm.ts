import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSignIn } from '../AuthContext';
import { registerService } from '../auth.service';

export const useRegisterForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const signIn = useSignIn();
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const response = await registerService({ email, password });
      
      const isSignInOk = signIn({
        auth: {
          token: response.accessToken,
          type: 'Bearer',
        },
        userState: response.user,
      });

      if (isSignInOk) {
        navigate('/');
      } else {
        setError('Failed to sign in. Please try again.');
      }
    } catch (err: unknown) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      setError((err as any)?.response?.data?.message || 'Registration failed. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    isLoading,
    error,
    handleRegister,
  };
};
