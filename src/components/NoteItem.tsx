import { useState } from 'react';
import { Trash2, FileText, CalendarDays } from 'lucide-react';
import { NoteItem } from '../data/notesData';

interface NoteProps extends NoteItem {
  onDelete: (id: string) => void;
}

export default function NoteItemBlock({ id, title, category, content, createdAt, onDelete }: NoteProps) {
  const [isHovering, setIsHovering] = useState(false);

  const categoryStyles = {
    work: 'bg-blue-100 text-blue-700 border-blue-300',
    personal: 'bg-green-100 text-green-700 border-green-300',
    ideas: 'bg-amber-100 text-amber-700 border-amber-300'
  };

  const formattedDate = new Date(createdAt).toLocaleDateString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric'
  });

  return (
    <div
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="flex flex-col gap-3 p-5 rounded-2xl border transition-all duration-300 group bg-white/60 border-rose-100 hover:border-orange-300 dark:bg-rose-950/40 dark:border-rose-900/30 dark:hover:border-orange-500 shadow-md backdrop-blur-sm relative"
    >
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-orange-100 to-rose-100 dark:from-orange-900/50 dark:to-rose-900/50 rounded-lg">
            <FileText className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 leading-tight">
            {title}
          </h3>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${categoryStyles[category]}`}>
          {category}
        </span>
      </div>

      <p className="text-slate-600 dark:text-slate-300 text-sm whitespace-pre-wrap leading-relaxed mt-2 pl-1 break-words">
        {content}
      </p>

      <div className="flex justify-between items-center mt-4 pt-4 border-t border-rose-100 dark:border-rose-900/30">
        <div className="flex items-center gap-1.5 text-xs text-rose-900/60 dark:text-rose-200/50 font-medium">
          <CalendarDays className="w-3.5 h-3.5" />
          {formattedDate}
        </div>

        {isHovering && (
          <button
            onClick={() => onDelete(id)}
            className="text-slate-400 hover:text-red-500 transition-colors bg-white/50 dark:bg-slate-900/50 p-1.5 rounded-full shadow-sm hover:shadow-md transform hover:scale-110"
            aria-label="Delete note"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
