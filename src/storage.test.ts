import { beforeEach, describe, expect, it } from 'vitest'
import { loadTodos, saveTodos } from './storage'
import type { Todo } from './types'

const STORAGE_KEY = 'todo-app.todos.v1'

const valid: Todo = { id: '1', title: 'a', done: false, createdAt: 0 }

beforeEach(() => {
  localStorage.clear()
})

describe('loadTodos', () => {
  it('returns an empty list when nothing is stored', () => {
    expect(loadTodos()).toEqual([])
  })

  it('round-trips saved todos', () => {
    saveTodos([valid])
    expect(loadTodos()).toEqual([valid])
  })

  it('returns an empty list for corrupt JSON instead of throwing', () => {
    localStorage.setItem(STORAGE_KEY, '{not json')
    expect(loadTodos()).toEqual([])
  })

  it('returns an empty list when the payload is not an array', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ todos: [valid] }))
    expect(loadTodos()).toEqual([])
  })

  it('drops entries that do not match the Todo shape', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([valid, { id: '2' }, null, 'nope', { ...valid, done: 'yes' }]),
    )

    expect(loadTodos()).toEqual([valid])
  })
})
