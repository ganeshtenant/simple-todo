export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export type TaskInput = Omit<Task, 'id' | 'createdAt'>;

export interface TasksContextType {
  tasks: Task[];
  addTask: (text: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
}