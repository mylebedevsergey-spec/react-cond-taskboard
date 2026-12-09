# TaskBoard. Условный рендеринг и рендеринг списков на TypeScript

Практическое задание 1.4 по React. Vite, React 18, TypeScript в строгом режиме.

## Где что лежит

- `src/types/task.ts` interface Task с полями id, title, isCompleted.
- `src/components/TaskBoard.tsx` список задач. Props типизированы интерфейсом `TaskBoardProps`
  (`tasks: Task[]`), any нигде нет. Пустой массив даёт сообщение «Задач нет» вместо пустого `<ul>`.
  Задачи выводятся через `tasks.map()`, ключ `key={task.id}`.
- `src/components/TaskItem.tsx` одна задача. Завершённая зачёркнута (`text-decoration: line-through`),
  выводится серым и с отметкой «готово».
- `src/App.tsx` держит задачи в состоянии. Галочка переключает isCompleted, кнопка «Очистить список»
  показывает пустое состояние, «Вернуть задачи» возвращает исходный список.

## Запуск

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # tsc без ошибок и сборка в dist

## Тесты

    npm test

Семь тестов на Vitest и Testing Library: число пунктов списка, сообщение для пустого массива и отсутствие
`<ul>`, зачёркивание только у завершённых, передача id по клику, отсутствие предупреждений React о key,
ключ из `task.id` в исходнике, переключение задачи и очистка в App.
