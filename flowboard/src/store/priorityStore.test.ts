// Requirement: createTask store action handles priority and dueDate (spec task 6.1)
// Requirement: updateTask store action handles priority and dueDate (spec task 6.2)
// Requirement: onRehydrateStorage defaults legacy tasks (spec task 6.3)

import { describe, it, expect, beforeEach } from 'vitest'
import { act } from '@testing-library/react'
import { useBoardStore } from './useBoardStore'
// Priority type and PRIORITY_STYLES do not exist yet — imports will fail RED
import type { Priority } from '../types'

// ─── Helpers ──────────────────────────────────────────────────────────────────

function resetStore() {
  useBoardStore.setState({
    boards: [],
    columns: [],
    tasks: [],
    activeBoardId: null,
    version: '1',
  })
}

/** Build a board and return its Todo column id */
function buildBoard() {
  act(() => {
    useBoardStore.getState().createBoard('Test Board', undefined, 'blue')
  })
  const { columns } = useBoardStore.getState()
  const todoCol = columns.find(c => c.name === 'Todo')!
  return { todoCol }
}

/** Build a valid Zustand persist envelope around our AppState */
function makeEnvelope(appState: Record<string, unknown>) {
  return JSON.stringify({ state: appState, version: 0 })
}

async function rehydrate() {
  await act(async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Zustand persist.rehydrate() is not part of the public typed API
    await (useBoardStore as any).persist.rehydrate()
  })
}

beforeEach(() => {
  localStorage.clear()
  resetStore()
})

// ─── Task 6.1 — createTask handles priority and dueDate ───────────────────────

describe('createTask store action handles priority and dueDate', () => {
  it('defaults priority to medium when not provided', () => {
    // Arrange
    const { todoCol } = buildBoard()

    // Act
    act(() => {
      useBoardStore.getState().createTask(todoCol.id, 'Task with no priority')
    })

    // Assert
    const task = useBoardStore.getState().tasks[0]
    const priority: Priority = task.priority
    expect(priority).toBe('medium')
  })

  it('stores explicit high priority', () => {
    // Arrange
    const { todoCol } = buildBoard()

    // Act
    act(() => {
      useBoardStore.getState().createTask(todoCol.id, 'High priority task', 'high')
    })

    // Assert
    const task = useBoardStore.getState().tasks[0]
    expect(task.priority).toBe('high')
  })

  it('defaults priority to medium when invalid value provided', () => {
    // Arrange
    const { todoCol } = buildBoard()

    // Act
    act(() => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- intentional invalid value to test the guard/default logic
      useBoardStore.getState().createTask(todoCol.id, 'Bad priority task', 'critical' as any)
    })

    // Assert
    const task = useBoardStore.getState().tasks[0]
    expect(task.priority).toBe('medium')
  })

  it('stores valid dueDate string', () => {
    // Arrange
    const { todoCol } = buildBoard()
    const dueDate = '2026-12-31'

    // Act
    act(() => {
      useBoardStore.getState().createTask(todoCol.id, 'Task with due date', undefined, dueDate)
    })

    // Assert
    const task = useBoardStore.getState().tasks[0]
    expect(task.dueDate).toBe('2026-12-31')
  })

  it('stores undefined when dueDate is an invalid date string', () => {
    // Arrange
    const { todoCol } = buildBoard()

    // Act
    act(() => {
      useBoardStore.getState().createTask(todoCol.id, 'Task bad date', undefined, 'not-a-date')
    })

    // Assert
    const task = useBoardStore.getState().tasks[0]
    expect(task.dueDate).toBeUndefined()
  })

  it('stores undefined when dueDate is falsy', () => {
    // Arrange
    const { todoCol } = buildBoard()

    // Act
    act(() => {
      useBoardStore.getState().createTask(todoCol.id, 'Task no due date', undefined, '')
    })

    // Assert
    const task = useBoardStore.getState().tasks[0]
    expect(task.dueDate).toBeUndefined()
  })
})

// ─── Task 6.2 — updateTask handles priority and dueDate ──────────────────────

describe('updateTask store action handles priority and dueDate', () => {
  it('updates priority on existing task', () => {
    // Arrange
    const { todoCol } = buildBoard()
    act(() => {
      useBoardStore.getState().createTask(todoCol.id, 'Task to update priority')
    })
    const task = useBoardStore.getState().tasks[0]
    expect(task.priority).toBe('medium') // sanity check — starts as medium

    // Act
    act(() => {
      useBoardStore.getState().updateTask(task.id, { priority: 'low' as Priority })
    })

    // Assert
    const updated = useBoardStore.getState().tasks.find(t => t.id === task.id)!
    expect(updated.priority).toBe('low')
  })

  it('updates dueDate on existing task', () => {
    // Arrange
    const { todoCol } = buildBoard()
    act(() => {
      useBoardStore.getState().createTask(todoCol.id, 'Task to set due date')
    })
    const task = useBoardStore.getState().tasks[0]

    // Act
    act(() => {
      useBoardStore.getState().updateTask(task.id, { dueDate: '2026-06-15' })
    })

    // Assert
    const updated = useBoardStore.getState().tasks.find(t => t.id === task.id)!
    expect(updated.dueDate).toBe('2026-06-15')
  })

  it('clears dueDate to undefined', () => {
    // Arrange
    const { todoCol } = buildBoard()
    act(() => {
      useBoardStore.getState().createTask(todoCol.id, 'Task to clear due date', undefined, '2026-06-15')
    })
    const task = useBoardStore.getState().tasks[0]
    expect(task.dueDate).toBe('2026-06-15') // sanity check

    // Act
    act(() => {
      useBoardStore.getState().updateTask(task.id, { dueDate: undefined })
    })

    // Assert
    const updated = useBoardStore.getState().tasks.find(t => t.id === task.id)!
    expect(updated.dueDate).toBeUndefined()
  })
})

// ─── Task 6.3 — onRehydrateStorage defaults legacy tasks ─────────────────────

describe('onRehydrateStorage defaults legacy tasks', () => {
  it('defaults missing priority to medium', async () => {
    // Arrange — legacy task without priority field
    const now = new Date().toISOString()
    localStorage.setItem(
      'flowboard_state',
      makeEnvelope({
        version: '1',
        boards: [{ id: 'b1', name: 'Board', color: 'blue', createdAt: now }],
        columns: [
          { id: 'c1', boardId: 'b1', name: 'Todo',  position: 0 },
          { id: 'c2', boardId: 'b1', name: 'Doing', position: 1 },
          { id: 'c3', boardId: 'b1', name: 'Done',  position: 2 },
        ],
        tasks: [
          {
            id: 't1',
            boardId: 'b1',
            columnId: 'c1',
            title: 'Legacy task',
            position: 0,
            createdAt: now,
            updatedAt: now,
            // priority intentionally absent (legacy data)
          },
        ],
        activeBoardId: 'b1',
      })
    )

    // Act
    await rehydrate()

    // Assert
    const { tasks } = useBoardStore.getState()
    const legacy = tasks.find(t => t.id === 't1')!
    expect(legacy.priority).toBe('medium')
  })

  it('defaults missing dueDate to undefined', async () => {
    // Arrange — legacy task without dueDate field
    const now = new Date().toISOString()
    localStorage.setItem(
      'flowboard_state',
      makeEnvelope({
        version: '1',
        boards: [{ id: 'b2', name: 'Board 2', color: 'green', createdAt: now }],
        columns: [
          { id: 'c4', boardId: 'b2', name: 'Todo',  position: 0 },
          { id: 'c5', boardId: 'b2', name: 'Doing', position: 1 },
          { id: 'c6', boardId: 'b2', name: 'Done',  position: 2 },
        ],
        tasks: [
          {
            id: 't2',
            boardId: 'b2',
            columnId: 'c4',
            title: 'Another legacy task',
            position: 0,
            createdAt: now,
            updatedAt: now,
            // dueDate intentionally absent (legacy data)
          },
        ],
        activeBoardId: 'b2',
      })
    )

    // Act
    await rehydrate()

    // Assert
    const { tasks } = useBoardStore.getState()
    const legacy = tasks.find(t => t.id === 't2')!
    expect(legacy.dueDate).toBeUndefined()
  })
})
