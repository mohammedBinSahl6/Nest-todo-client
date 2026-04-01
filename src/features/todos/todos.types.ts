import type { BaseEntity } from '../../types/global.types';

export const TodoStatus = {
  OPEN: 'OPEN',
  IN_PROGRESS: 'IN_PROGRESS',
  DONE: 'DONE',
} as const;

export type TodoStatus = (typeof TodoStatus)[keyof typeof TodoStatus];

export interface Todo extends BaseEntity {
  title: string;
  description?: string | null;
  status: TodoStatus;
  userId: string;
}

export interface CreateTodoDto {
  title: string;
  description?: string;
  status?: TodoStatus;
}

export interface UpdateTodoDto {
  title?: string;
  description?: string;
  status?: TodoStatus;
}
