import { useEffect, useReducer } from 'react'
import { loadTodos, saveTodos } from './storage'
import { createState, reducer } from './todosReducer'

const UNDO_TIMEOUT_MS = 7000

export function useTodos() {
  const [state, dispatch] = useReducer(reducer, undefined, () =>
    createState(loadTodos()),
  )

  useEffect(() => {
    saveTodos(state.todos)
  }, [state.todos])

  // An offered undo expires on its own so the toast can't linger forever.
  useEffect(() => {
    if (state.undo === null) return
    const timer = setTimeout(() => dispatch({ type: 'dismissUndo' }), UNDO_TIMEOUT_MS)
    return () => clearTimeout(timer)
  }, [state.undo])

  return {
    todos: state.todos,
    undo: state.undo,
    addTodo: (title: string) => dispatch({ type: 'add', title }),
    toggleTodo: (id: string) => dispatch({ type: 'toggle', id }),
    editTodo: (id: string, title: string) => dispatch({ type: 'edit', id, title }),
    removeTodo: (id: string) => dispatch({ type: 'remove', id }),
    clearCompleted: () => dispatch({ type: 'clearCompleted' }),
    undoLast: () => dispatch({ type: 'undo' }),
    dismissUndo: () => dispatch({ type: 'dismissUndo' }),
  }
}
