import { CheckCircle, Circle, ListTodo } from 'lucide-react';
import { Task } from '../App';

interface TaskStatsProps {
  tasks: Task[];
}

function TaskStats({ tasks }: TaskStatsProps) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
            <ListTodo className="text-blue-600 dark:text-blue-400" size={24} />
          </div>
          <div>
            <p className="text-slate-600 dark:text-slate-400 text-sm">Total Tasks</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{total}</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
            <CheckCircle className="text-green-600 dark:text-green-400" size={24} />
          </div>
          <div>
            <p className="text-slate-600 dark:text-slate-400 text-sm">Completed</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{completed}</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg">
            <Circle className="text-orange-600 dark:text-orange-400" size={24} />
          </div>
          <div>
            <p className="text-slate-600 dark:text-slate-400 text-sm">Pending</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{pending}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskStats;
