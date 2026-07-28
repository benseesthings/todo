import { useState, type KeyboardEvent } from 'react'
import type { Todo } from '../types'

type Props = {
  todo: Todo
  onToggle: (id: string) => void
  onEdit: (id: string, title: string) => void
  onRemove: (id: string) => void
}

export default function TodoItem({ todo, onToggle, onEdit, onRemove }: Props) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)

  function startEditing() {
    // Seed from the current title — it may have changed since mount (undo).
    setDraft(todo.title)
    setEditing(true)
  }

  function commit() {
    const trimmed = draft.trim()
    if (trimmed === '') {
      onRemove(todo.id)
    } else if (trimmed !== todo.title) {
      onEdit(todo.id, trimmed)
    }
    setEditing(false)
  }

  function cancel() {
    setDraft(todo.title)
    setEditing(false)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') commit()
    if (event.key === 'Escape') cancel()
  }

  return (
    <li className={todo.done ? 'item done' : 'item'}>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        aria-label={`Mark "${todo.title}" as ${todo.done ? 'not done' : 'done'}`}
      />

      {editing ? (
        <input
          className="input edit"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
          aria-label={`Edit "${todo.title}"`}
          autoFocus
        />
      ) : (
        // A button, not a span: editing has to be reachable by keyboard.
        <button className="title" onClick={startEditing}>
          {todo.title}
        </button>
      )}

      <button
        className="remove"
        onClick={() => onRemove(todo.id)}
        aria-label={`Delete "${todo.title}"`}
      >
        ×
      </button>
    </li>
  )
}
