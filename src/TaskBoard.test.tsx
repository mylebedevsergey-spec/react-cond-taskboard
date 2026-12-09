import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { TaskBoard } from './components/TaskBoard';
import App from './App';
import type { Task } from './types/task';

const tasks: Task[] = [
  { id: 10, title: 'Первая', isCompleted: false },
  { id: 20, title: 'Вторая', isCompleted: true },
];

describe('TaskBoard', () => {
  // Идёт первым: React предупреждает о key только при первом рендере компонента.
  it('React не выдаёт предупреждений, в том числе про key', () => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<TaskBoard tasks={tasks} onToggle={() => {}} />);
    expect(err).not.toHaveBeenCalled();
    err.mockRestore();
  });

  it('key берётся из task.id, а не из индекса', () => {
    const src = readFileSync(resolve(__dirname, 'components/TaskBoard.tsx'), 'utf8');
    expect(src).toMatch(/key=\{task\.id\}/);
    expect(src).not.toMatch(/key=\{(index|i|idx)\}/);
  });

  it('рисует каждую задачу отдельным пунктом', () => {
    render(<TaskBoard tasks={tasks} onToggle={() => {}} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Выполнено 1 из 2')).toBeTruthy();
  });

  it('для пустого массива показывает «Задач нет» и не рисует список', () => {
    const { container } = render(<TaskBoard tasks={[]} onToggle={() => {}} />);
    expect(screen.getByText('Задач нет')).toBeTruthy();
    expect(container.querySelector('ul')).toBeNull();
  });

  it('завершённая задача зачёркнута, незавершённая нет', () => {
    render(<TaskBoard tasks={tasks} onToggle={() => {}} />);
    expect(screen.getByText('Вторая').style.textDecoration).toBe('line-through');
    expect(screen.getByText('Первая').style.textDecoration).toBe('none');
    expect(screen.getAllByText('готово')).toHaveLength(1);
  });

  it('клик по галочке передаёт id задачи наверх', () => {
    const onToggle = vi.fn();
    render(<TaskBoard tasks={tasks} onToggle={onToggle} />);
    fireEvent.click(screen.getAllByRole('checkbox')[0]);
    expect(onToggle).toHaveBeenCalledWith(10);
  });

});

describe('App', () => {
  it('переключает задачу и показывает пустое состояние после очистки', () => {
    render(<App />);
    const title = screen.getByText('Зачеркнуть выполненные задачи');
    expect(title.style.textDecoration).toBe('none');
    fireEvent.click(title);
    expect(title.style.textDecoration).toBe('line-through');
    fireEvent.click(screen.getByText('Очистить список'));
    expect(screen.getByText('Задач нет')).toBeTruthy();
  });
});
