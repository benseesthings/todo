import { isTodo, type Todo } from './types'

const STORAGE_KEY = 'todo-app.todos.v1'

/**
 * Reads persisted todos, degrading to an empty list rather than throwing.
 * Every failure here is recoverable — a blank list beats a blank screen.
 */
export function loadTodos(): Todo[] {
  let raw: string | null
  try {
    raw = localStorage.getItem(STORAGE_KEY)
  } catch {
    // Storage blocked entirely (Safari private mode, cookies disabled).
    return []
  }

  if (raw === null) return []

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    // Corrupt payload — a half-written or hand-edited value.
    return []
  }

  // Shape is validated, never coerced: anything unrecognized is dropped.
  if (!Array.isArray(parsed)) return []
  return parsed.filter(isTodo)
}

export function saveTodos(todos: Todo[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  } catch {
    // Quota exceeded or storage blocked. In-memory state is still correct,
    // so the session keeps working — only persistence is lost.
  }
}
