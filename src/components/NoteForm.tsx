import { useState } from 'react';
import { Plus } from 'lucide-react';
import { NoteItem } from '../data/notesData';

interface NoteFormProps {
  onAddNote: (note: Omit<NoteItem, 'id' | 'createdAt'>) => void;
}

export default function NoteForm({ onAddNote }: NoteFormProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<'work' | 'personal' | 'ideas'>('work');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && content.trim()) {
      onAddNote({
        title: title.trim(),
        content: content.trim(),
        category
      });
      setTitle('');
      setContent('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 p-6 bg-white/40 dark:bg-rose-950/20 backdrop-blur-md rounded-2xl border border-white/50 dark:border-rose-900/30 shadow-lg">
      <div className="space-y-4">
        <div className="flex gap-4 flex-col sm:flex-row">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title..."
            className="flex-1 px-5 py-3.5 rounded-xl border-2 border-rose-100 dark:border-rose-900/50 bg-white/70 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100 placeholder-rose-400 dark:placeholder-rose-600 focus:outline-none focus:border-orange-500 dark:focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all shadow-sm font-medium"
            required
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as any)}
            className="sm:w-48 px-5 py-3.5 rounded-xl border-2 border-rose-100 dark:border-rose-900/50 bg-white/70 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all shadow-sm font-medium cursor-pointer"
          >
            <option value="work">Work</option>
            <option value="personal">Personal</option>
            <option value="ideas">Ideas</option>
          </select>
        </div>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your note here..."
          rows={3}
          className="w-full px-5 py-3.5 rounded-xl border-2 border-rose-100 dark:border-rose-900/50 bg-white/70 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100 placeholder-rose-400 dark:placeholder-rose-600 focus:outline-none focus:border-orange-500 dark:focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all shadow-sm resize-none"
          required
        />

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-8 py-3.5 bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white rounded-xl font-bold flex items-center gap-2 transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-orange-500/25"
          >
            <Plus size={20} className="stroke-[3]" />
            Save Note
          </button>
        </div>
      </div>
    </form>
  );
}
