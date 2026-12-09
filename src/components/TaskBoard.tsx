import type { Task } from '../types/task';
import { TaskItem } from './TaskItem';

interface TaskBoardProps {
  tasks: Task[];
  onToggle: (id: number) => void;
}

export function TaskBoard({ tasks, onToggle }: TaskBoardProps) {
  // Пустой массив: вместо пустого <ul> отдельное сообщение.
  if (tasks.length === 0) {
    return <p className="board__empty">Задач нет</p>;
  }

  const done = tasks.filter((t) => t.isCompleted).length;

  return (
    <section className="board">
      <p className="board__stats">
        Выполнено {done} из {tasks.length}
      </p>
      <ul className="board__list">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={onToggle} />
        ))}
      </ul>
    </section>
  );
}
