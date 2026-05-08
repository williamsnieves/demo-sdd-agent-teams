// Requirement: User can rename an existing board
// Requirement: User can delete a board with confirmation
// Scenario: renameBoard and deleteBoard store actions

import { act } from '@testing-library/react'
import { useBoardStore } from './useBoardStore'

// ─── Helpers ──────────────────────────────────────────────────────────────────

function resetStore() {
  useBoardStore.setState({
    boards: [],
    columns: [],
    tasks: [],
    activeBoardId: null,
  })
}

function buildBoard(name = 'Test Board') {
  act(() => {
    useBoardStore.getState().createBoard(name, undefined, 'blue')
  })
  const { boards, columns } = useBoardStore.getState()
  const board = boards[boards.length - 1]
  const todoCol = columns.find(c => c.boardId === board.id && c.name === 'Todo')!
  const doingCol = columns.find(c => c.boardId === board.id && c.name === 'Doing')!
  const doneCol = columns.find(c => c.boardId === board.id && c.name === 'Done')!
  return { board, todoCol, doingCol, doneCol }
}

beforeEach(() => {
  localStorage.clear()
  resetStore()
})

// ─── Task 5.1 — renameBoard ───────────────────────────────────────────────────

// Requirement: User can rename an existing board
describe('User can rename an existing board', () => {
  it('valid rename updates the board name in state', () => {
    // Arrange
    const { board } = buildBoard('Original Name')
    const { renameBoard } = useBoardStore.getState()

    // Act
    act(() => { renameBoard(board.id, 'New Name') })

    // Assert
    const updated = useBoardStore.getState().boards.find(b => b.id === board.id)!
    expect(updated.name).toBe('New Name')
  })

  it('empty name is rejected — board name remains unchanged', () => {
    // Arrange
    const { board } = buildBoard('Unchanged Board')
    const { renameBoard } = useBoardStore.getState()

    // Act
    act(() => { renameBoard(board.id, '') })

    // Assert
    const after = useBoardStore.getState().boards.find(b => b.id === board.id)!
    expect(after.name).toBe('Unchanged Board')
  })

  it('whitespace-only name is rejected — board name remains unchanged', () => {
    // Arrange
    const { board } = buildBoard('Solid Name')
    const { renameBoard } = useBoardStore.getState()

    // Act
    act(() => { renameBoard(board.id, '   ') })

    // Assert
    const after = useBoardStore.getState().boards.find(b => b.id === board.id)!
    expect(after.name).toBe('Solid Name')
  })

  it('renaming one board does not affect other boards', () => {
    // Arrange
    buildBoard('Board A')
    const boardA = useBoardStore.getState().boards[0]
    buildBoard('Board B')
    const boardB = useBoardStore.getState().boards[1]
    const { renameBoard } = useBoardStore.getState()

    // Act
    act(() => { renameBoard(boardA.id, 'Board A Renamed') })

    // Assert
    const { boards } = useBoardStore.getState()
    expect(boards.find(b => b.id === boardB.id)!.name).toBe('Board B')
  })
})

// ─── Task 5.2 — deleteBoard ───────────────────────────────────────────────────

// Requirement: User can delete a board with confirmation
describe('User can delete a board with confirmation', () => {
  it('deletes the board — board is removed from state', () => {
    // Arrange
    const { board } = buildBoard('Board to Delete')
    const { deleteBoard } = useBoardStore.getState()

    // Act
    act(() => { deleteBoard(board.id) })

    // Assert
    const { boards } = useBoardStore.getState()
    expect(boards.find(b => b.id === board.id)).toBeUndefined()
  })

  it('deletes all columns belonging to the board', () => {
    // Arrange
    const { board } = buildBoard('Deleting Board')
    const { deleteBoard } = useBoardStore.getState()
    const beforeColumns = useBoardStore.getState().columns.filter(c => c.boardId === board.id)
    expect(beforeColumns).toHaveLength(3) // sanity check

    // Act
    act(() => { deleteBoard(board.id) })

    // Assert
    const { columns } = useBoardStore.getState()
    expect(columns.filter(c => c.boardId === board.id)).toHaveLength(0)
  })

  it('deletes all tasks belonging to the board', () => {
    // Arrange
    const { board, todoCol } = buildBoard('Board With Tasks')
    act(() => {
      useBoardStore.getState().createTask(todoCol.id, 'Task 1')
      useBoardStore.getState().createTask(todoCol.id, 'Task 2')
    })
    expect(useBoardStore.getState().tasks.filter(t => t.boardId === board.id)).toHaveLength(2)
    const { deleteBoard } = useBoardStore.getState()

    // Act
    act(() => { deleteBoard(board.id) })

    // Assert
    const { tasks } = useBoardStore.getState()
    expect(tasks.filter(t => t.boardId === board.id)).toHaveLength(0)
  })

  it('activeBoardId is set to next board id when boards remain after deletion', () => {
    // Arrange
    buildBoard('Board A')
    const boardA = useBoardStore.getState().boards[0]
    buildBoard('Board B')
    const boardB = useBoardStore.getState().boards[1]
    act(() => { useBoardStore.getState().setActiveBoard(boardA.id) })
    const { deleteBoard } = useBoardStore.getState()

    // Act
    act(() => { deleteBoard(boardA.id) })

    // Assert — activeBoardId set to the remaining board
    const { activeBoardId, boards } = useBoardStore.getState()
    expect(boards).toHaveLength(1)
    expect(activeBoardId).toBe(boardB.id)
  })

  it('activeBoardId is set to null when the last board is deleted', () => {
    // Arrange
    const { board } = buildBoard('Last Board')
    const { deleteBoard } = useBoardStore.getState()

    // Act
    act(() => { deleteBoard(board.id) })

    // Assert
    const { boards, activeBoardId } = useBoardStore.getState()
    expect(boards).toHaveLength(0)
    expect(activeBoardId).toBeNull()
  })

  it('deleting one board does not affect columns or tasks of other boards', () => {
    // Arrange
    const { board: boardA, todoCol: todoA } = buildBoard('Board A')
    act(() => { useBoardStore.getState().createTask(todoA.id, 'Task in A') })
    buildBoard('Board B')
    const boardB = useBoardStore.getState().boards[1]
    const { deleteBoard } = useBoardStore.getState()

    // Act
    act(() => { deleteBoard(boardA.id) })

    // Assert — Board B columns and tasks untouched
    const { columns, tasks } = useBoardStore.getState()
    expect(columns.filter(c => c.boardId === boardB.id)).toHaveLength(3)
    expect(tasks.filter(t => t.boardId === boardB.id)).toHaveLength(0)
  })
})
