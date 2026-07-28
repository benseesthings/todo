import type { Todo } from './types'

/** A snapshot taken before a destructive action, so it can be restored. */
export type UndoEntry = {
  todos: Todo[]
  label: string
}

export type State = {
  todos: Todo[]
  undo: UndoEntry | null
}

export type Action =
  | { type: 'add'; title: string }
  | { type: 'toggle'; id: string }
  | { type: 'edit'; id: string; title: string }
  | { type: 'remove'; id: string }
  | { type: 'clearCompleted' }
  | { type: 'undo' }
  | { type: 'dismissUndo' }

/** Wraps a todo list as state with no pending undo — any non-destructive
 *  action invalidates an older snapshot, so restoring it would drop the edit. */
export function createState(todos: Todo[]): State {
  return { todos, undo: null }
}

function createTodo(title: string): Todo {
  return {
    id: crypto.randomUUID(),
    title,
    done: false,
    createdAt: Date.now(),
  }
}

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'add':
      return createState([...state.todos, createTodo(action.title)])

    case 'toggle':
      return createState(
        state.todos.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t)),
      )

    case 'edit':
      return createState(
        state.todos.map((t) => (t.id === action.id ? { ...t, title: action.title } : t)),
      )

    case 'remove': {
      const target = state.todos.find((t) => t.id === action.id)
      if (target === undefined) return state
      return {
        todos: state.todos.filter((t) => t.id !== action.id),
        undo: { todos: state.todos, label: 'Todo deleted' },
      }
    }

    case 'clearCompleted': {
      const remaining = state.todos.filter((t) => !t.done)
      const cleared = state.todos.length - remaining.length
      if (cleared === 0) return state
      return {
        todos: remaining,
        undo: {
          todos: state.todos,
          label: `${cleared} completed ${cleared === 1 ? 'todo' : 'todos'} cleared`,
        },
      }
    }

    case 'undo':
      if (state.undo === null) return state
      return createState(state.undo.todos)

    case 'dismissUndo':
      return state.undo === null ? state : { ...state, undo: null }
  }
}
