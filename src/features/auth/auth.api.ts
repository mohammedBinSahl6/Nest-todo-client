import { apiClient } from '../../services/api.service';
import { API_ENDPOINTS } from '../../constants/api.const';
import type { LoginRequest, RegisterRequest, AuthResponse } from './auth.types';
import type { BaseResponse } from '../../types/global.types';

export const loginApi = async (data: LoginRequest): Promise<AuthResponse> => {
  const response = await apiClient.post<BaseResponse<AuthResponse>>(API_ENDPOINTS.AUTH.LOGIN, data);
  return response.data.data;
};

export const registerApi = async (data: RegisterRequest): Promise<AuthResponse> => {
  const response = await apiClient.post<BaseResponse<AuthResponse>>(API_ENDPOINTS.AUTH.REGISTER, data);
  return response.data.data;
};
