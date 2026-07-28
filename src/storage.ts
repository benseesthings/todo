import { isTodo, type Todo } from './types'

const STORAGE_KEY = 'todo-app.todos.v1'

export function loadTodos(): Todo[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw === null) return []

  const parsed: unknown = JSON.parse(raw)
  if (!Array.isArray(parsed)) return []
  return parsed.filter(isTodo)
}

export function saveTodos(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}
