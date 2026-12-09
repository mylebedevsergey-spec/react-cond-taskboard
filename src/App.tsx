import { useState } from 'react';
import type { Task } from './types/task';
import { TaskBoard } from './components/TaskBoard';

const initialTasks: Task[] = [
  { id: 1, title: 'Описать interface Task', isCompleted: true },
  { id: 2, title: 'Вывести список через map()', isCompleted: true },
  { id: 3, title: 'Показать сообщение для пустого списка', isCompleted: false },
  { id: 4, title: 'Зачеркнуть выполненные задачи', isCompleted: false },
];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const toggle = (id: number) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t)));

  return (
    <main className="app">
      <h1>TaskBoard</h1>
      <div className="app__controls">
        <button onClick={() => setTasks([])}>Очистить список</button>
        <button onClick={() => setTasks(initialTasks)}>Вернуть задачи</button>
      </div>
      <TaskBoard tasks={tasks} onToggle={toggle} />
    </main>
  );
}
