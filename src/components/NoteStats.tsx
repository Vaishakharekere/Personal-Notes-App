import { FileText, Briefcase, Lightbulb, User } from 'lucide-react';
import { NoteItem } from '../data/notesData';

interface NoteStatsProps {
  notes: NoteItem[];
}

export default function NoteStats({ notes }: NoteStatsProps) {
  const total = notes.length;
  const workCount = notes.filter((note) => note.category === 'work').length;
  const personalCount = notes.filter((note) => note.category === 'personal').length;
  const ideasCount = notes.filter((note) => note.category === 'ideas').length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-white/60 dark:bg-rose-950/40 backdrop-blur-md rounded-2xl shadow-md border border-white/50 dark:border-rose-900/30 p-5 flex flex-col items-center justify-center">
        <div className="p-3 bg-rose-100/50 dark:bg-rose-900/40 rounded-xl mb-3">
          <FileText className="text-rose-600 dark:text-rose-400 w-6 h-6" />
        </div>
        <p className="text-3xl font-extrabold text-rose-950 dark:text-rose-100">{total}</p>
        <p className="text-rose-700/70 dark:text-rose-400/80 font-medium text-xs uppercase tracking-wider mt-1">Total Notes</p>
      </div>

      <div className="bg-white/60 dark:bg-rose-950/40 backdrop-blur-md rounded-2xl shadow-md border border-white/50 dark:border-rose-900/30 p-5 flex flex-col items-center justify-center">
        <div className="p-3 bg-blue-100/50 dark:bg-blue-900/40 rounded-xl mb-3">
          <Briefcase className="text-blue-600 dark:text-blue-400 w-6 h-6" />
        </div>
        <p className="text-3xl font-extrabold text-rose-950 dark:text-rose-100">{workCount}</p>
        <p className="text-blue-700/70 dark:text-blue-400/80 font-medium text-xs uppercase tracking-wider mt-1">Work</p>
      </div>

      <div className="bg-white/60 dark:bg-rose-950/40 backdrop-blur-md rounded-2xl shadow-md border border-white/50 dark:border-rose-900/30 p-5 flex flex-col items-center justify-center">
        <div className="p-3 bg-green-100/50 dark:bg-green-900/40 rounded-xl mb-3">
          <User className="text-green-600 dark:text-green-400 w-6 h-6" />
        </div>
        <p className="text-3xl font-extrabold text-rose-950 dark:text-rose-100">{personalCount}</p>
        <p className="text-green-700/70 dark:text-green-400/80 font-medium text-xs uppercase tracking-wider mt-1">Personal</p>
      </div>

      <div className="bg-white/60 dark:bg-rose-950/40 backdrop-blur-md rounded-2xl shadow-md border border-white/50 dark:border-rose-900/30 p-5 flex flex-col items-center justify-center">
        <div className="p-3 bg-amber-100/50 dark:bg-amber-900/40 rounded-xl mb-3">
          <Lightbulb className="text-amber-600 dark:text-amber-400 w-6 h-6" />
        </div>
        <p className="text-3xl font-extrabold text-rose-950 dark:text-rose-100">{ideasCount}</p>
        <p className="text-amber-700/70 dark:text-amber-400/80 font-medium text-xs uppercase tracking-wider mt-1">Ideas</p>
      </div>
    </div>
  );
}
