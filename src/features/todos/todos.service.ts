import * as todosApi from './todos.api';
import type { CreateTodoDto, UpdateTodoDto, Todo } from './todos.types';

export const getTodos = async (): Promise<Todo[]> => {
  try {
    return await todosApi.fetchTodosApi();
  } catch (error) {
    console.error('Failed to fetch todos', error);
    throw error;
  }
};

export const createTodo = async (data: CreateTodoDto): Promise<Todo> => {
  try {
    return await todosApi.createTodoApi(data);
  } catch (error) {
    console.error('Failed to create todo', error);
    throw error;
  }
};

export const updateTodo = async (id: string, data: UpdateTodoDto): Promise<Todo> => {
  try {
    return await todosApi.updateTodoApi(id, data);
  } catch (error) {
    console.error('Failed to update todo', error);
    throw error;
  }
};

export const deleteTodo = async (id: string): Promise<void> => {
  try {
    await todosApi.deleteTodoApi(id);
  } catch (error) {
    console.error('Failed to delete todo', error);
    throw error;
  }
};
