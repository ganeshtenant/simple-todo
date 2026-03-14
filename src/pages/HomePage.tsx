import { Header } from '../components/Header';
import { TaskInput } from '../components/TaskInput';
import { TaskList } from '../components/TaskList';
import { useTasks } from '../hooks/useTasks';

export const HomePage = () => {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <TaskInput onAddTask={addTask} />
      <TaskList 
        tasks={tasks}
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
      />
    </div>
  );
};