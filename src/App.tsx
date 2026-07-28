import { useMemo, useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import TodoFilters from './components/TodoFilters'
import { useTodos } from './useTodos'
import type { Filter } from './types'

export default function App() {
  const { todos, addTodo, toggleTodo, editTodo, removeTodo, clearCompleted } = useTodos()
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
      <h1>Todo</h1>

      <TodoInput onAdd={addTodo} />

      <TodoList
        todos={visible}
        onToggle={toggleTodo}
        onEdit={editTodo}
        onRemove={removeTodo}
      />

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
    </main>
  )
}
