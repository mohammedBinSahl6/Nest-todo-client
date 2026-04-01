import { TodoStatus } from '../todos.types';
import type { Todo } from '../todos.types';
import { Trash2, CheckCircle, Circle } from 'lucide-react';
import { cn } from '../../../lib/utils';

interface TodoItemProps {
  todo: Todo;
  onUpdate: (id: string, data: { status: TodoStatus }) => Promise<Todo>;
  onDelete: (id: string) => Promise<void>;
}


export const TodoItem = ({ todo, onUpdate, onDelete }: TodoItemProps) => {
  const isDone = todo.status === TodoStatus.DONE;
  console.log(todo)

  const toggleStatus = async () => {
    const nextStatus = isDone ? TodoStatus.OPEN : TodoStatus.DONE;
    await onUpdate(todo.id, { status: nextStatus });
  };

  return (
    <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/20 border border-border/50 group transition-all duration-300 hover:bg-secondary/40 hover:translate-x-1">
      <div className="flex items-center space-x-4">
        <button
          onClick={toggleStatus}
          className="text-muted-foreground hover:text-primary transition-colors"
        >
          {isDone ? (
            <CheckCircle className="h-6 w-6 text-primary fill-primary/10" />
          ) : (
            <Circle className="h-6 w-6" />
          )}
        </button>
        
        <div className="flex flex-col">
          <span className={cn(
            "text-base font-medium transition-all duration-300",
            isDone && "line-through text-muted-foreground"
          )}>
            {todo.title}
          </span>
          {todo.description && (
            <span className="text-xs text-muted-foreground mt-1 line-clamp-1 italic">
              {todo.description}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <span className={cn(
          "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
          todo.status === TodoStatus.OPEN && "bg-blue-500/10 text-blue-400 border border-blue-500/20",
          todo.status === TodoStatus.IN_PROGRESS && "bg-amber-500/10 text-amber-400 border border-amber-500/20",
          todo.status === TodoStatus.DONE && "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
        )}>
          {todo.status.replace('_', ' ')}
        </span>
        
        <button
          onClick={() => onDelete(todo.id)}
          className="opacity-0 group-hover:opacity-100 p-2 text-muted-foreground hover:text-destructive transition-all duration-200"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
