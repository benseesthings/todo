import { useEffect, useReducer } from 'react'
import { loadTodos, saveTodos } from './storage'
import type { Todo } from './types'

type Action =
  | { type: 'add'; title: string }
  | { type: 'toggle'; id: string }
  | { type: 'edit'; id: string; title: string }
  | { type: 'remove'; id: string }
  | { type: 'clearCompleted' }

function reducer(todos: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'add':
      return [
        ...todos,
        {
          id: crypto.randomUUID(),
          title: action.title,
          done: false,
          createdAt: Date.now(),
        },
      ]
    case 'toggle':
      return todos.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t))
    case 'edit':
      return todos.map((t) => (t.id === action.id ? { ...t, title: action.title } : t))
    case 'remove':
      return todos.filter((t) => t.id !== action.id)
    case 'clearCompleted':
      return todos.filter((t) => !t.done)
  }
}

export function useTodos() {
  const [todos, dispatch] = useReducer(reducer, undefined, loadTodos)

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  return {
    todos,
    addTodo: (title: string) => dispatch({ type: 'add', title }),
    toggleTodo: (id: string) => dispatch({ type: 'toggle', id }),
    editTodo: (id: string, title: string) => dispatch({ type: 'edit', id, title }),
    removeTodo: (id: string) => dispatch({ type: 'remove', id }),
    clearCompleted: () => dispatch({ type: 'clearCompleted' }),
  }
}
