import { describe, expect, it } from 'vitest'
import { createState, reducer, type State } from './todosReducer'
import type { Todo } from './types'

function todo(id: string, title: string, done = false): Todo {
  return { id, title, done, createdAt: 0 }
}

function stateOf(...todos: Todo[]): State {
  return createState(todos)
}

describe('add', () => {
  it('appends an active todo with a generated id', () => {
    const next = reducer(stateOf(), { type: 'add', title: 'write tests' })

    expect(next.todos).toHaveLength(1)
    expect(next.todos[0]).toMatchObject({ title: 'write tests', done: false })
    expect(next.todos[0].id).not.toBe('')
  })

  it('gives each todo a distinct id', () => {
    const one = reducer(stateOf(), { type: 'add', title: 'a' })
    const two = reducer(one, { type: 'add', title: 'b' })

    expect(two.todos[0].id).not.toBe(two.todos[1].id)
  })
})

describe('toggle', () => {
  it('flips only the matching todo', () => {
    const next = reducer(stateOf(todo('1', 'a'), todo('2', 'b')), {
      type: 'toggle',
      id: '1',
    })

    expect(next.todos.map((t) => t.done)).toEqual([true, false])
  })
})

describe('edit', () => {
  it('replaces the title of the matching todo', () => {
    const next = reducer(stateOf(todo('1', 'old')), {
      type: 'edit',
      id: '1',
      title: 'new',
    })

    expect(next.todos[0].title).toBe('new')
  })
})

describe('remove', () => {
  it('drops the todo and offers an undo snapshot', () => {
    const before = stateOf(todo('1', 'a'), todo('2', 'b'))
    const next = reducer(before, { type: 'remove', id: '1' })

    expect(next.todos.map((t) => t.id)).toEqual(['2'])
    expect(next.undo?.todos).toEqual(before.todos)
  })

  it('is a no-op for an unknown id, with no undo offered', () => {
    const before = stateOf(todo('1', 'a'))
    const next = reducer(before, { type: 'remove', id: 'missing' })

    expect(next).toBe(before)
  })
})

describe('clearCompleted', () => {
  it('keeps active todos and offers an undo snapshot', () => {
    const before = stateOf(todo('1', 'a', true), todo('2', 'b'), todo('3', 'c', true))
    const next = reducer(before, { type: 'clearCompleted' })

    expect(next.todos.map((t) => t.id)).toEqual(['2'])
    expect(next.undo?.label).toBe('2 completed todos cleared')
  })

  it('singularizes the label for one cleared todo', () => {
    const next = reducer(stateOf(todo('1', 'a', true)), { type: 'clearCompleted' })

    expect(next.undo?.label).toBe('1 completed todo cleared')
  })

  it('is a no-op when nothing is completed', () => {
    const before = stateOf(todo('1', 'a'))
    const next = reducer(before, { type: 'clearCompleted' })

    expect(next).toBe(before)
  })
})

describe('undo', () => {
  it('restores the snapshot, preserving order', () => {
    const before = stateOf(todo('1', 'a'), todo('2', 'b'), todo('3', 'c'))
    const removed = reducer(before, { type: 'remove', id: '2' })
    const restored = reducer(removed, { type: 'undo' })

    expect(restored.todos).toEqual(before.todos)
    expect(restored.undo).toBeNull()
  })

  it('restores every todo dropped by clearCompleted', () => {
    const before = stateOf(todo('1', 'a', true), todo('2', 'b', true))
    const cleared = reducer(before, { type: 'clearCompleted' })
    const restored = reducer(cleared, { type: 'undo' })

    expect(restored.todos).toEqual(before.todos)
  })

  it('is a no-op when nothing is pending', () => {
    const before = stateOf(todo('1', 'a'))
    expect(reducer(before, { type: 'undo' })).toBe(before)
  })

  it('is discarded by an unrelated action so an edit cannot be reverted away', () => {
    const removed = reducer(stateOf(todo('1', 'a'), todo('2', 'b')), {
      type: 'remove',
      id: '1',
    })
    const edited = reducer(removed, { type: 'edit', id: '2', title: 'changed' })

    expect(edited.undo).toBeNull()
    expect(reducer(edited, { type: 'undo' }).todos[0].title).toBe('changed')
  })
})

describe('dismissUndo', () => {
  it('clears a pending snapshot', () => {
    const removed = reducer(stateOf(todo('1', 'a')), { type: 'remove', id: '1' })

    expect(reducer(removed, { type: 'dismissUndo' }).undo).toBeNull()
  })
})
