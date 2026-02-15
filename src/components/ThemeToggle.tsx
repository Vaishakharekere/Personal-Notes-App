import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  isDarkMode: boolean;
  onToggle: () => void;
}

function ThemeToggle({ isDarkMode, onToggle }: ThemeToggleProps) {
  return (
    <button
      onClick={onToggle}
      className={`p-2.5 rounded-full transition-all duration-300 shadow-md ${isDarkMode
          ? 'bg-rose-900/50 text-orange-400 hover:bg-rose-800/50 ring-1 ring-rose-700/50'
          : 'bg-white/80 text-orange-500 hover:bg-white ring-1 ring-orange-200'
        }`} aria-label="Toggle theme"
    >
      {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
    </button>
  );
}

export default ThemeToggle;
