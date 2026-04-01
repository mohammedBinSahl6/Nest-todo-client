import { loginApi, registerApi } from './auth.api';
import type { LoginRequest, RegisterRequest, AuthResponse } from './auth.types';

export const loginService = async (data: LoginRequest): Promise<AuthResponse> => {
  try {
    return await loginApi(data);
  } catch (error) {
    console.error('Login failed', error);
    throw error;
  }
};

export const registerService = async (data: RegisterRequest): Promise<AuthResponse> => {
  try {
    return await registerApi(data);
  } catch (error) {
    console.error('Registration failed', error);
    throw error;
  }
};
