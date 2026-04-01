import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { CreateTodoDto } from '../todos.types';

interface TodoFormProps {
  onSubmit: (data: CreateTodoDto) => Promise<unknown>;
}

export const TodoForm = ({ onSubmit }: TodoFormProps) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    setIsSubmitting(true);
    try {
      await onSubmit({ title, description });
      setTitle('');
      setDescription('');
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col space-y-4 p-6 rounded-2xl bg-secondary/10 border border-border/50 shadow-inner">
      <div className="space-y-4">
        <div className="space-y-1">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            required
            className="w-full bg-transparent border-0 border-b border-border/70 focus:border-primary focus:ring-0 text-xl font-bold placeholder:text-muted-foreground/50 transition-all duration-300"
          />
        </div>
        
        <div className="space-y-1">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add a description (optional)..."
            className="w-full bg-transparent border-0 border-b border-border/70 focus:border-primary focus:ring-0 text-sm placeholder:text-muted-foreground/50 transition-all duration-300 resize-none h-10 hover:h-20"
          />
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={!title.trim() || isSubmitting}
          className="inline-flex items-center space-x-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg hover:shadow-primary/20 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:scale-100"
        >
          {isSubmitting ? (
            <span className="animate-spin h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full" />
          ) : (
            <>
              <Plus className="h-4 w-4" />
              <span>Add Todo</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};
