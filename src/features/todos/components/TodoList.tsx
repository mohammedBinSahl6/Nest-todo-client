import { useTodos } from '../hooks/useTodos';
import { TodoItem } from './TodoItem';
import { TodoForm } from './TodoForm';
import { ListTodo, CloudRain } from 'lucide-react';

export const TodoList = () => {
  const { todos, isLoading, error, addTodo, editTodo, removeTodo } = useTodos();
  console.log(todos)

  return (
    <div className="flex flex-col w-full max-w-2xl mx-auto space-y-12 py-10 px-4 min-h-screen">
      <header className="flex items-center justify-between pb-8 border-b border-white/5">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-primary/10 text-primary animate-pulse">
            <ListTodo className="h-8 w-8" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-blue-300 bg-clip-text text-transparent">
              Tasks
            </h1>
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-[0.2em]">
              Simplify your flow
            </p>
          </div>
        </div>
        
        <div className="flex flex-col items-end">
          <span className="text-3xl font-black text-foreground/50">
            {todos.filter(t => t.status === 'DONE').length}/{todos.length}
          </span>
          <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
            Completed
          </p>
        </div>
      </header>

      <section className="space-y-4">
        <TodoForm onSubmit={addTodo} />
      </section>

      <section className="space-y-3 relative group">
        {isLoading && todos.length === 0 ? (
          <div className="flex items-center justify-center py-20 animate-pulse">
            <div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          </div>
        ) : todos.length > 0 ? (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onUpdate={editTodo}
              onDelete={removeTodo}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center space-y-4 text-muted-foreground/30 border-2 border-dashed border-border/20 rounded-3xl group-hover:border-primary/20 transition-all duration-500">
            <CloudRain className="h-16 w-16 group-hover:text-primary/10 transition-all duration-500" />
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight">Nothing here yet</span>
              <p className="text-xs font-medium max-w-[200px] mx-auto mt-1">
                Add your first task and start the magic.
              </p>
            </div>
          </div>
        )}
      </section>

      {error && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-medium animate-in fade-in slide-in-from-bottom-5 duration-500 shadow-2xl backdrop-blur-md">
          {error}
        </div>
      )}
    </div>
  );
};
