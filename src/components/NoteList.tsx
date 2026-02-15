import NoteItemBlock from './NoteItem';
import { NoteItem } from '../data/notesData';

interface NoteListProps {
  notes: NoteItem[];
  onDelete: (id: string) => void;
  filter: 'all' | 'work' | 'personal' | 'ideas';
}

export default function NoteList({ notes, onDelete, filter }: NoteListProps) {
  const filteredNotes = notes.filter((note) => {
    if (filter === 'all') return true;
    return note.category === filter;
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      {filteredNotes.length === 0 ? (
        <div className="col-span-full text-center py-16 bg-white/40 dark:bg-rose-950/20 rounded-3xl border-2 border-dashed border-rose-200 dark:border-rose-900/50">
          <p className="text-xl font-medium text-rose-500/70 dark:text-rose-400/60">
            {filter === 'all'
              ? "You haven't written any notes yet. Start typing!"
              : `No notes found in the ${filter} category.`}
          </p>
        </div>
      ) : (
        filteredNotes.map((note) => (
          <NoteItemBlock
            key={note.id}
            id={note.id}
            title={note.title}
            category={note.category}
            content={note.content}
            createdAt={note.createdAt}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}
