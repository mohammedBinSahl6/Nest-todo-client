import { apiClient } from '../../services/api.service';
import { API_ENDPOINTS } from '../../constants/api.const';
import type { CreateTodoDto, Todo, UpdateTodoDto } from './todos.types';
import type { BaseResponse } from '../../types/global.types';

export const fetchTodosApi = async (): Promise<Todo[]> => {
  const response = await apiClient.get<BaseResponse<Todo[]>>(API_ENDPOINTS.TODOS.BASE);
  return response.data.data;
};

export const createTodoApi = async (data: CreateTodoDto): Promise<Todo> => {
  const response = await apiClient.post<BaseResponse<Todo>>(API_ENDPOINTS.TODOS.BASE, data);
  return response.data.data;
};

export const updateTodoApi = async (id: string, data: UpdateTodoDto): Promise<Todo> => {
  const response = await apiClient.patch<BaseResponse<Todo>>(`${API_ENDPOINTS.TODOS.BASE}/${id}`, data);
  return response.data.data;
};

export const deleteTodoApi = async (id: string): Promise<void> => {
  await apiClient.delete(`${API_ENDPOINTS.TODOS.BASE}/${id}`);
};
