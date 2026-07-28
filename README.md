# Todo

React + TypeScript + Vite todo app boilerplate. State lives in a reducer and
persists to `localStorage`; no backend.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build to dist/
npm run preview    # serve the production build
```

## Layout

```
src/
  main.tsx                    entry point
  App.tsx                     composes input, list, filters
  useTodos.ts                 reducer + localStorage sync
  storage.ts                  load/save, validates stored shape
  types.ts                    Todo, Filter, isTodo guard
  components/
    TodoInput.tsx             new-todo form
    TodoList.tsx              list / empty state
    TodoItem.tsx              checkbox, double-click to edit, delete
    TodoFilters.tsx           all / active / completed
  index.css                   styles, light + dark
```

## Where to extend

- **Backend:** replace the `loadTodos`/`saveTodos` calls in `useTodos.ts` with
  fetches. The reducer and components stay as they are.
- **New fields** (due date, tags): add to `Todo` in `types.ts`, extend `isTodo`,
  then follow the type errors.
- **New operations:** add an `Action` variant in `useTodos.ts` — the `switch` is
  exhaustive, so TypeScript flags the missing case.
