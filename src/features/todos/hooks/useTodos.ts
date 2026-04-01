/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useCallback } from 'react';
import * as todosService from '../todos.service';
import type { CreateTodoDto, Todo, UpdateTodoDto } from '../todos.types';

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await todosService.getTodos();
      setTodos(data);
    } catch {
      setError('Could not load todos. Make sure the backend is running.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addTodo = async (data: CreateTodoDto) => {
    try {
      const newTodo = await todosService.createTodo(data);
      setTodos((prev) => [newTodo, ...prev]);
      return newTodo;
    } catch (err: unknown) {
      setError((err as any)?.response?.data?.message || 'Failed to add todo.');
      throw err;
    }
  };

  const editTodo = async (id: string, data: UpdateTodoDto) => {
    try {
      const updated = await todosService.updateTodo(id, data);
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
      return updated;
    } catch (err: unknown) {
      setError((err as any)?.response?.data?.message || 'Failed to update todo.');
      throw err;
    }
  };

  const removeTodo = async (id: string) => {
    try {
      await todosService.deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err: unknown) {
      setError((err as any)?.response?.data?.message || 'Failed to delete todo.');
      throw err;
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return {
    todos,
    isLoading,
    error,
    addTodo,
    editTodo,
    removeTodo,
    refreshTodos: fetchTodos,
  };
};
