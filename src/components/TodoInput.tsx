import { useState, type FormEvent } from 'react'

type Props = {
  onAdd: (title: string) => void
}

export default function TodoInput({ onAdd }: Props) {
  const [title, setTitle] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmed = title.trim()
    if (trimmed === '') return
    onAdd(trimmed)
    setTitle('')
  }

  return (
    <form className="input-row" onSubmit={handleSubmit}>
      <input
        className="input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs doing?"
        aria-label="New todo"
        autoFocus
      />

      <button className="add" type="submit" disabled={title.trim() === ''}>
        Add
      </button>
    </form>
  )
}
