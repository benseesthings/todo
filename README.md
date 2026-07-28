# Todo

React + TypeScript + Vite todo app boilerplate. State lives in a pure reducer and
persists to `localStorage`; no backend.

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # vitest
npm run lint       # eslint
npm run build      # typecheck + production build to dist/
npm run preview    # serve the production build
```

## Features

- Add, edit (click a title, or tab to it and press Enter), complete, and delete
- Filter by all / active / completed
- Undo for deletes and "clear completed", with a 7s expiry
- Persists to `localStorage`, tolerating corrupt or unavailable storage
- Light and dark themes, keyboard accessible, honors `prefers-reduced-motion`

## Layout

```
src/
  main.tsx                    entry point
  App.tsx                     composes input, list, filters, undo toast
  todosReducer.ts             pure state logic — actions, transitions, undo
  useTodos.ts                 React binding: reducer + persistence + undo timer
  storage.ts                  load/save, never throws, validates stored shape
  types.ts                    Todo, Filter, isTodo guard
  components/
    TodoInput.tsx             new-todo form
    TodoList.tsx              list / empty state
    TodoItem.tsx              checkbox, click-to-edit, delete
    TodoFilters.tsx           all / active / completed
    UndoToast.tsx             undo affordance for destructive actions
  index.css                   styles, light + dark
  *.test.ts                   unit tests, colocated
```

## Where to extend

- **Backend:** replace the `loadTodos`/`saveTodos` calls in `useTodos.ts` with
  fetches. The reducer and components stay as they are.
- **New fields** (due date, tags): add to `Todo` in `types.ts`, extend `isTodo`,
  then follow the type errors.
- **New operations:** add an `Action` variant in `todosReducer.ts` — the `switch`
  is exhaustive, so TypeScript flags the missing case.
