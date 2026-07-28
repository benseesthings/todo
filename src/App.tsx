import { useMemo, useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import TodoFilters from './components/TodoFilters'
import UndoToast from './components/UndoToast'
import { useTodos } from './useTodos'
import type { Filter } from './types'

export default function App() {
  const {
    todos,
    undo,
    addTodo,
    toggleTodo,
    editTodo,
    removeTodo,
    clearCompleted,
    undoLast,
    dismissUndo,
  } = useTodos()
  const [filter, setFilter] = useState<Filter>('all')

  const visible = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((t) => !t.done)
      case 'completed':
        return todos.filter((t) => t.done)
      case 'all':
        return todos
    }
  }, [todos, filter])

  const remaining = todos.filter((t) => !t.done).length

  return (
    <main className="app">
      <header className="header">
        <h1>Todo</h1>
        <span className="subtitle" aria-live="polite">
          {todos.length === 0
            ? ''
            : remaining === 0
              ? 'All done'
              : `${remaining} of ${todos.length}`}
        </span>
      </header>

      <div className="card">
        <TodoInput onAdd={addTodo} />

        <TodoList
          todos={visible}
          onToggle={toggleTodo}
          onEdit={editTodo}
          onRemove={removeTodo}
        />
      </div>

      {todos.length > 0 && (
        <footer className="footer">
          <span className="count">
            {remaining} {remaining === 1 ? 'item' : 'items'} left
          </span>
          <TodoFilters value={filter} onChange={setFilter} />
          <button
            className="link"
            onClick={clearCompleted}
            disabled={remaining === todos.length}
          >
            Clear completed
          </button>
        </footer>
      )}

      {undo !== null && (
        <UndoToast label={undo.label} onUndo={undoLast} onDismiss={dismissUndo} />
      )}
    </main>
  )
}
