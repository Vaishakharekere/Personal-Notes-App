import { useState, useEffect } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import NoteStats from './components/NoteStats';
import ThemeToggle from './components/ThemeToggle';
import { initialNotes, NoteItem } from './data/notesData';
import { Library } from 'lucide-react';

function App() {
  const [notes, setNotes] = useState<NoteItem[]>(() => {
    const saved = localStorage.getItem('personal-notes');
    return saved ? JSON.parse(saved) : initialNotes;
  });
  const [filter, setFilter] = useState<'all' | 'work' | 'personal' | 'ideas'>('all');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    localStorage.setItem('personal-notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const addNote = (newNoteData: Omit<NoteItem, 'id' | 'createdAt'>) => {
    const newNote: NoteItem = {
      ...newNoteData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };
    setNotes([newNote, ...notes]);
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-rose-100 dark:from-orange-950 dark:to-rose-950 transition-colors duration-500 font-sans">
      <div className="container mx-auto px-4 py-10 max-w-5xl">
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 pb-6 border-b border-rose-200 dark:border-rose-900/50">
          <div className="flex items-center gap-4 mb-4 sm:mb-0">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-rose-500 rounded-2xl shadow-lg shadow-orange-500/30 transform rotate-3">
              <Library className="w-8 h-8 text-white transform -rotate-3" />
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-rose-600 dark:from-orange-400 dark:to-rose-400 drop-shadow-sm tracking-tight">
                Personal Notes
              </h1>
              <p className="text-lg text-rose-900/70 dark:text-rose-200/60 font-medium mt-1">
                Capture ideas and organize your day
              </p>
            </div>
          </div>
          <ThemeToggle isDarkMode={isDarkMode} onToggle={() => setIsDarkMode(!isDarkMode)} />
        </header>

        <main>
          <NoteStats notes={notes} />

          <div className="max-w-4xl mx-auto mt-10">
            <NoteForm onAddNote={addNote} />

            <div className="flex flex-wrap gap-2 mb-8 items-center justify-center sm:justify-start bg-white/40 dark:bg-rose-950/20 backdrop-blur-md p-4 rounded-2xl border border-white/50 dark:border-rose-900/30 shadow-sm">
              <span className="text-rose-950 dark:text-rose-100 font-bold mr-2 hidden sm:block">Category Filter:</span>
              {(['all', 'work', 'personal', 'ideas'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-5 py-2.5 rounded-xl font-bold transition-all ${filter === f
                    ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md transform scale-105'
                    : 'bg-white/60 dark:bg-rose-900/40 text-rose-900/70 dark:text-rose-200/70 hover:bg-white dark:hover:bg-rose-800/60'
                    }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>

            <NoteList
              notes={notes}
              onDelete={deleteNote}
              filter={filter}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
