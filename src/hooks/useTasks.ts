import { useState, useEffect, useCallback } from 'react';
import { Task } from '../types/index';
import { loadTasks, saveTasks, generateTaskId } from '../utils/storage';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const savedTasks = loadTasks();
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = useCallback((text: string) => {
    if (text.trim() === '') return;

    const newTask: Task = {
      id: generateTaskId(),
      text: text.trim(),
      completed: false,
      createdAt: Date.now()
    };

    setTasks(prevTasks => [...prevTasks, newTask]);
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  }, []);

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask
  };
};