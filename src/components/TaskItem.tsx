import type { Task } from '../types/task';

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
}

// Одна задача. Завершённая зачёркнута и приглушена, у неё отметка «готово».
export function TaskItem({ task, onToggle }: TaskItemProps) {
  return (
    <li className={task.isCompleted ? 'task task--done' : 'task'}>
      <label>
        <input type="checkbox" checked={task.isCompleted} onChange={() => onToggle(task.id)} />
        <span
          className="task__title"
          style={{ textDecoration: task.isCompleted ? 'line-through' : 'none' }}
        >
          {task.title}
        </span>
      </label>
      {task.isCompleted && <span className="task__badge">готово</span>}
    </li>
  );
}
