import { Trash2, CheckCircle2, Circle } from 'lucide-react';
import { Task } from '../App';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <div className="group bg-white dark:bg-slate-800 rounded-lg shadow-sm hover:shadow-md transition-all p-4 flex items-center gap-3">
      <button
        onClick={() => onToggle(task.id)}
        className="flex-shrink-0 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
      >
        {task.completed ? (
          <CheckCircle2 size={24} className="text-green-600 dark:text-green-400" />
        ) : (
          <Circle size={24} />
        )}
      </button>

      <span
        className={`flex-1 text-slate-800 dark:text-slate-100 ${
          task.completed
            ? 'line-through text-slate-400 dark:text-slate-500'
            : ''
        }`}
      >
        {task.text}
      </span>

      <button
        onClick={() => onDelete(task.id)}
        className="flex-shrink-0 text-slate-400 hover:text-red-600 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
}

export default TaskItem;
