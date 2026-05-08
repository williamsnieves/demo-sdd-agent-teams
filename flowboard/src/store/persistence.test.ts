// Requirement: Application state persists to localStorage on every mutation
// Scenario: State written after board creation / version validation / rehydration

import { act } from '@testing-library/react'
import { useBoardStore } from './useBoardStore'
import type { Board, Column, Task } from '../types'

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Shape of what Zustand persist actually writes to localStorage (state envelope). */
interface PersistedState {
  version: string
  boards: Board[]
  columns: Column[]
  tasks: Task[]
  activeBoardId: string | null
}

/**
 * Zustand persist stores: { state: <AppState>, version: <number> }
 * Our app's version field lives inside `state.version`.
 * Returns `null` if nothing is stored yet.
 */
function getPersistedState(): PersistedState | null {
  const raw = localStorage.getItem('flowboard_state')
  if (!raw) return null
  const parsed = JSON.parse(raw) as { state: PersistedState }
  // Zustand v5 persist envelope: { state: {...}, version: 0 }
  return (parsed.state ?? parsed) as PersistedState
}

function resetStore() {
  useBoardStore.setState({
    boards: [],
    columns: [],
    tasks: [],
    activeBoardId: null,
    version: '1',
  })
}

async function rehydrate() {
  await act(async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Zustand persist.rehydrate() is not part of the public typed API
    await (useBoardStore as any).persist.rehydrate()
  })
}

/** Build a valid Zustand persist envelope around our AppState */
function makeEnvelope(appState: Record<string, unknown>) {
  return JSON.stringify({ state: appState, version: 0 })
}

beforeEach(() => {
  localStorage.clear()
  resetStore()
})

// ─── State written after mutation ─────────────────────────────────────────────

// Requirement: Application state persists to localStorage on every mutation
// Scenario: State written after board creation
describe('Application state persists to localStorage on every mutation', () => {
  it('writes to localStorage after createBoard — key flowboard_state is set', () => {
    // Arrange — persist writes initial empty state on store init; key already exists.
    // We verify that AFTER createBoard, the stored data reflects the new board.
    act(() => { useBoardStore.getState().createBoard('Sprint Board', undefined, 'blue') })

    // Act (read) — parse what persist wrote
    const state = getPersistedState()

    // Assert
    expect(state).not.toBeNull()
    expect(state!.boards.some(b => b.name === 'Sprint Board')).toBe(true)
  })

  it('State written after board creation — board and 3 default columns present in storage', () => {
    // Arrange
    // Act
    act(() => { useBoardStore.getState().createBoard('My Board', undefined, 'green') })

    // Assert
    const state = getPersistedState()!
    const { boards, columns } = state
    expect(boards).toHaveLength(1)
    expect(boards[0].name).toBe('My Board')
    expect(columns).toHaveLength(3)
    expect(columns.map(c => c.name).sort()).toEqual(['Doing', 'Done', 'Todo'])
  })

  it('State written after task creation — new task reflected in localStorage immediately', () => {
    // Arrange
    act(() => { useBoardStore.getState().createBoard('Board', undefined, 'blue') })
    const todoCol = useBoardStore.getState().columns.find(c => c.name === 'Todo')!

    // Act
    act(() => { useBoardStore.getState().createTask(todoCol.id, 'New task') })

    // Assert
    const state = getPersistedState()!
    expect(state.tasks).toHaveLength(1)
    expect(state.tasks[0].title).toBe('New task')
  })

  it('State written after task movement — updated columnId and positions in localStorage', () => {
    // Arrange
    act(() => { useBoardStore.getState().createBoard('Board', undefined, 'blue') })
    const { columns, createTask } = useBoardStore.getState()
    const todoCol  = columns.find(c => c.name === 'Todo')!
    const doingCol = columns.find(c => c.name === 'Doing')!
    act(() => { createTask(todoCol.id, 'Task to move') })
    const task = useBoardStore.getState().tasks[0]

    // Act
    act(() => { useBoardStore.getState().moveTask(task.id, doingCol.id) })

    // Assert
    const state = getPersistedState()!
    const moved = state.tasks.find(t => t.id === task.id)
    expect(moved?.columnId).toBe(doingCol.id)
    expect(moved?.position).toBe(0)
  })

  it('writes to localStorage after deleteTask', () => {
    // Arrange
    act(() => { useBoardStore.getState().createBoard('Board', undefined, 'blue') })
    const todoCol = useBoardStore.getState().columns.find(c => c.name === 'Todo')!
    act(() => { useBoardStore.getState().createTask(todoCol.id, 'To delete') })
    const task = useBoardStore.getState().tasks[0]

    // Act
    act(() => { useBoardStore.getState().deleteTask(task.id) })

    // Assert
    const state = getPersistedState()!
    expect(state.tasks).toHaveLength(0)
  })
})

// ─── Version field ────────────────────────────────────────────────────────────

// Requirement: Storage schema is versioned
// Scenario: Valid version accepted
describe('Storage schema is versioned', () => {
  it('persisted state contains version field set to "1" after any mutation', () => {
    // Arrange
    // Act
    act(() => { useBoardStore.getState().createBoard('Versioned Board', undefined, 'red') })

    // Assert
    const state = getPersistedState()!
    expect(state.version).toBe('1')
  })

  it('version field remains "1" after createTask mutation', () => {
    // Arrange
    act(() => { useBoardStore.getState().createBoard('Board', undefined, 'blue') })
    const todoCol = useBoardStore.getState().columns.find(c => c.name === 'Todo')!

    // Act
    act(() => { useBoardStore.getState().createTask(todoCol.id, 'Task') })

    // Assert
    const state = getPersistedState()!
    expect(state.version).toBe('1')
  })
})

// ─── Rehydration ──────────────────────────────────────────────────────────────

// Requirement: Application restores full state from localStorage on load
// Scenario: Data survives page refresh
describe('Application restores full state from localStorage on load', () => {
  it('Data survives page refresh — boards restored after rehydration', async () => {
    // Arrange — pre-populate localStorage with a valid versioned state
    const now = new Date().toISOString()
    localStorage.setItem('flowboard_state', makeEnvelope({
      version: '1',
      boards: [{ id: 'b1', name: 'Restored Board', color: 'blue', createdAt: now }],
      columns: [
        { id: 'c1', boardId: 'b1', name: 'Todo',  position: 0 },
        { id: 'c2', boardId: 'b1', name: 'Doing', position: 1 },
        { id: 'c3', boardId: 'b1', name: 'Done',  position: 2 },
      ],
      tasks: [],
      activeBoardId: 'b1',
    }))

    // Act
    await rehydrate()

    // Assert
    const { boards } = useBoardStore.getState()
    expect(boards).toHaveLength(1)
    expect(boards[0].name).toBe('Restored Board')
  })

  it('Active board view restored — activeBoardId restored from localStorage', async () => {
    // Arrange
    const now = new Date().toISOString()
    localStorage.setItem('flowboard_state', makeEnvelope({
      version: '1',
      boards: [{ id: 'b99', name: 'Active Board', color: 'green', createdAt: now }],
      columns: [
        { id: 'c1', boardId: 'b99', name: 'Todo',  position: 0 },
        { id: 'c2', boardId: 'b99', name: 'Doing', position: 1 },
        { id: 'c3', boardId: 'b99', name: 'Done',  position: 2 },
      ],
      tasks: [],
      activeBoardId: 'b99',
    }))

    // Act
    await rehydrate()

    // Assert
    expect(useBoardStore.getState().activeBoardId).toBe('b99')
  })

  it('Data survives page refresh — tasks restored with correct columnId and position', async () => {
    // Arrange
    const now = new Date().toISOString()
    localStorage.setItem('flowboard_state', makeEnvelope({
      version: '1',
      boards: [{ id: 'b1', name: 'Board', color: 'blue', createdAt: now }],
      columns: [
        { id: 'c1', boardId: 'b1', name: 'Todo',  position: 0 },
        { id: 'c2', boardId: 'b1', name: 'Doing', position: 1 },
        { id: 'c3', boardId: 'b1', name: 'Done',  position: 2 },
      ],
      tasks: [
        { id: 't1', boardId: 'b1', columnId: 'c2', title: 'In Progress', position: 0, createdAt: now, updatedAt: now },
        { id: 't2', boardId: 'b1', columnId: 'c1', title: 'Todo item',   position: 0, createdAt: now, updatedAt: now },
      ],
      activeBoardId: 'b1',
    }))

    // Act
    await rehydrate()

    // Assert
    const { tasks } = useBoardStore.getState()
    expect(tasks).toHaveLength(2)
    const t1 = tasks.find(t => t.id === 't1')!
    expect(t1.title).toBe('In Progress')
    expect(t1.columnId).toBe('c2')
    expect(t1.position).toBe(0)
  })

  it('First-load empty state — no boards when no meaningful data stored', async () => {
    // Arrange — beforeEach clears localStorage and resets store to empty initial state.
    // Persist writes that empty state back immediately; rehydrating it should give us
    // zero boards (equivalent to a first load with no user data).

    // Act
    await rehydrate()

    // Assert
    const { boards, columns, tasks, activeBoardId } = useBoardStore.getState()
    expect(boards).toHaveLength(0)
    expect(columns).toHaveLength(0)
    expect(tasks).toHaveLength(0)
    expect(activeBoardId).toBeNull()
  })

  it('deleted board is absent after rehydration — persisted state reflects post-delete', async () => {
    // Arrange
    act(() => { useBoardStore.getState().createBoard('To Delete', undefined, 'blue') })
    const board = useBoardStore.getState().boards[0]
    act(() => { useBoardStore.getState().deleteBoard(board.id) })

    // Act — simulate page refresh via rehydration
    await rehydrate()

    // Assert
    const { boards, activeBoardId } = useBoardStore.getState()
    expect(boards.find(b => b.id === board.id)).toBeUndefined()
    expect(activeBoardId).toBeNull()
  })
})

// ─── Version validation — invalid data discarded ─────────────────────────────

// Requirement: Storage schema is versioned
// Scenario: Missing or unknown version discarded
describe('Storage schema is versioned — invalid or missing version discarded', () => {
  it('discards stored state with unknown version and resets to empty state', async () => {
    // Arrange
    localStorage.setItem('flowboard_state', makeEnvelope({
      version: '2',   // unrecognised
      boards: [{ id: 'bad', name: 'Should not load', color: 'red', createdAt: new Date().toISOString() }],
      columns: [],
      tasks: [],
      activeBoardId: null,
    }))

    // Act
    await rehydrate()

    // Assert — stored data discarded; store is empty
    const { boards, tasks } = useBoardStore.getState()
    expect(boards).toHaveLength(0)
    expect(tasks).toHaveLength(0)
  })

  it('discards stored state with missing version field and resets to empty state', async () => {
    // Arrange
    localStorage.setItem('flowboard_state', makeEnvelope({
      // version field absent
      boards: [{ id: 'bad', name: 'Should not load', color: 'red', createdAt: new Date().toISOString() }],
      columns: [],
      tasks: [],
      activeBoardId: null,
    }))

    // Act
    await rehydrate()

    // Assert
    const { boards } = useBoardStore.getState()
    expect(boards).toHaveLength(0)
  })

  it('accepts valid version "1" and restores state normally', async () => {
    // Arrange
    const now = new Date().toISOString()
    localStorage.setItem('flowboard_state', makeEnvelope({
      version: '1',   // valid
      boards: [{ id: 'ok', name: 'Valid Board', color: 'blue', createdAt: now }],
      columns: [
        { id: 'c1', boardId: 'ok', name: 'Todo',  position: 0 },
        { id: 'c2', boardId: 'ok', name: 'Doing', position: 1 },
        { id: 'c3', boardId: 'ok', name: 'Done',  position: 2 },
      ],
      tasks: [],
      activeBoardId: 'ok',
    }))

    // Act
    await rehydrate()

    // Assert — state restored normally
    const { boards, activeBoardId } = useBoardStore.getState()
    expect(boards).toHaveLength(1)
    expect(boards[0].name).toBe('Valid Board')
    expect(activeBoardId).toBe('ok')
  })
})
