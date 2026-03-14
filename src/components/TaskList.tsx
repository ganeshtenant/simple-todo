import { Task } from '../types/index';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export const TaskList = ({ tasks, onToggleTask, onDeleteTask }: TaskListProps) => {
  if (tasks.length === 0) {
    return (
      <div className="bg-gray-50 min-h-96 px-6 py-12">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">No tasks yet</h3>
          <p className="text-gray-600">Add your first task above to get started!</p>
        </div>
      </div>
    );
  }

  const completedTasks = tasks.filter(task => task.completed);
  const incompleteTasks = tasks.filter(task => !task.completed);

  return (
    <div className="bg-gray-50 min-h-96 px-6 py-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Tasks ({incompleteTasks.length} remaining)
            </h2>
            {completedTasks.length > 0 && (
              <span className="text-sm text-gray-500">
                {completedTasks.length} completed
              </span>
            )}
          </div>
        </div>

        <div className="space-y-3">
          {incompleteTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggleTask}
              onDelete={onDeleteTask}
            />
          ))}
          
          {completedTasks.length > 0 && (
            <>
              <div className="pt-6 pb-3">
                <div className="border-t border-gray-200"></div>
                <h3 className="text-sm font-medium text-gray-500 mt-4">Completed</h3>
              </div>
              {completedTasks.map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={onToggleTask}
                  onDelete={onDeleteTask}
                />
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};