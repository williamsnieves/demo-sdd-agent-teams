// Requirement: Domain data model — store actions
// Scenario: All store actions correctly mutate state per spec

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

function buildBoard() {
  act(() => {
    useBoardStore.getState().createBoard('Test Board', undefined, 'blue')
  })
  const { boards, columns } = useBoardStore.getState()
  const board = boards[0]
  const todoCol  = columns.find(c => c.name === 'Todo')!
  const doingCol = columns.find(c => c.name === 'Doing')!
  const doneCol  = columns.find(c => c.name === 'Done')!
  return { board, todoCol, doingCol, doneCol }
}

function buildTasks(columnId: string, titles: string[]) {
  act(() => {
    for (const title of titles) {
      useBoardStore.getState().createTask(columnId, title)
    }
  })
}

beforeEach(() => {
  localStorage.clear()
  resetStore()
})

// ─── createBoard ──────────────────────────────────────────────────────────────

// Requirement: User can create a named board
// Scenario: Successful board creation
describe('User can create a named board', () => {
  it('creates a board with a generated id, name, color, and ISO createdAt', () => {
    // Arrange
    const { createBoard } = useBoardStore.getState()

    // Act
    act(() => { createBoard('Sprint Board', undefined, 'blue') })

    // Assert
    const { boards } = useBoardStore.getState()
    expect(boards).toHaveLength(1)
    expect(typeof boards[0].id).toBe('string')
    expect(boards[0].id.length).toBeGreaterThan(0)
    expect(boards[0].name).toBe('Sprint Board')
    expect(boards[0].color).toBe('blue')
    expect(typeof boards[0].createdAt).toBe('string')
    expect(() => new Date(boards[0].createdAt)).not.toThrow()
  })

  it('stores an optional description when provided', () => {
    // Arrange
    const { createBoard } = useBoardStore.getState()

    // Act
    act(() => { createBoard('Design Board', 'UI tasks', 'green') })

    // Assert
    const { boards } = useBoardStore.getState()
    expect(boards[0].description).toBe('UI tasks')
  })

  it('description is undefined when not provided', () => {
    // Arrange
    const { createBoard } = useBoardStore.getState()

    // Act
    act(() => { createBoard('Minimal Board', undefined, 'red') })

    // Assert
    const { boards } = useBoardStore.getState()
    expect(boards[0].description).toBeUndefined()
  })

  it('sets activeBoardId to the new board id', () => {
    // Arrange
    const { createBoard } = useBoardStore.getState()

    // Act
    act(() => { createBoard('Active Board', undefined, 'orange') })

    // Assert
    const { boards, activeBoardId } = useBoardStore.getState()
    expect(activeBoardId).toBe(boards[0].id)
  })
})

// ─── Default columns ──────────────────────────────────────────────────────────

// Requirement: New board initialises with default columns
// Scenario: Default columns present after board creation
describe('New board initialises with default columns', () => {
  it('creates exactly 3 columns after board creation', () => {
    // Arrange

    // Act
    const { board } = buildBoard()

    // Assert
    const { columns } = useBoardStore.getState()
    const boardColumns = columns.filter(c => c.boardId === board.id)
    expect(boardColumns).toHaveLength(3)
  })

  it('creates a Todo column at position 0 belonging to the board', () => {
    // Arrange

    // Act
    const { board } = buildBoard()

    // Assert
    const { columns } = useBoardStore.getState()
    const todo = columns.find(c => c.boardId === board.id && c.name === 'Todo')
    expect(todo).toBeDefined()
    expect(todo!.position).toBe(0)
  })

  it('creates a Doing column at position 1 belonging to the board', () => {
    // Arrange

    // Act
    const { board } = buildBoard()

    // Assert
    const { columns } = useBoardStore.getState()
    const doing = columns.find(c => c.boardId === board.id && c.name === 'Doing')
    expect(doing).toBeDefined()
    expect(doing!.position).toBe(1)
  })

  it('creates a Done column at position 2 belonging to the board', () => {
    // Arrange

    // Act
    const { board } = buildBoard()

    // Assert
    const { columns } = useBoardStore.getState()
    const done = columns.find(c => c.boardId === board.id && c.name === 'Done')
    expect(done).toBeDefined()
    expect(done!.position).toBe(2)
  })
})

// ─── setActiveBoard ───────────────────────────────────────────────────────────

// Requirement: User can open a selected board
// Scenario: Opening a board from the list
describe('User can open a selected board', () => {
  it('setActiveBoard updates activeBoardId to the given board id', () => {
    // Arrange
    buildBoard()
    act(() => { useBoardStore.getState().createBoard('Second Board', undefined, 'dark') })
    const { boards, setActiveBoard } = useBoardStore.getState()
    const secondId = boards[1].id

    // Act
    act(() => { setActiveBoard(secondId) })

    // Assert
    expect(useBoardStore.getState().activeBoardId).toBe(secondId)
  })
})

// ─── createTask ───────────────────────────────────────────────────────────────

// Requirement: User can create a task with a required title
// Scenario: Task created in a column
describe('User can create a task with a required title', () => {
  it('creates a task in the specified column with the given title', () => {
    // Arrange
    const { todoCol } = buildBoard()

    // Act
    act(() => { useBoardStore.getState().createTask(todoCol.id, 'Write docs') })

    // Assert
    const { tasks } = useBoardStore.getState()
    expect(tasks).toHaveLength(1)
    expect(tasks[0].columnId).toBe(todoCol.id)
    expect(tasks[0].title).toBe('Write docs')
  })

  it('first task in an empty column gets position 0', () => {
    // Arrange
    const { todoCol } = buildBoard()

    // Act
    act(() => { useBoardStore.getState().createTask(todoCol.id, 'First task') })

    // Assert
    const { tasks } = useBoardStore.getState()
    expect(tasks[0].position).toBe(0)
  })

  it('second task appended at position 1 (position = existing task count)', () => {
    // Arrange
    const { todoCol } = buildBoard()
    buildTasks(todoCol.id, ['First task', 'Second task'])

    // Act — already done above, just assert
    const { tasks } = useBoardStore.getState()
    const sorted = [...tasks].sort((a, b) => a.position - b.position)

    // Assert
    expect(sorted[0].title).toBe('First task')
    expect(sorted[0].position).toBe(0)
    expect(sorted[1].title).toBe('Second task')
    expect(sorted[1].position).toBe(1)
  })

  it('task is created with id, boardId, createdAt, and updatedAt', () => {
    // Arrange
    const { board, todoCol } = buildBoard()

    // Act
    act(() => { useBoardStore.getState().createTask(todoCol.id, 'Metadata task') })

    // Assert
    const { tasks } = useBoardStore.getState()
    expect(typeof tasks[0].id).toBe('string')
    expect(tasks[0].id.length).toBeGreaterThan(0)
    expect(tasks[0].boardId).toBe(board.id)
    expect(typeof tasks[0].createdAt).toBe('string')
    expect(typeof tasks[0].updatedAt).toBe('string')
  })
})

// ─── updateTask ───────────────────────────────────────────────────────────────

// Requirement: User can view and edit a task via the right-side detail panel
// Scenario: Save changes updates the task
describe('User can view and edit a task via the right-side detail panel', () => {
  function setupTask() {
    const { todoCol } = buildBoard()
    act(() => { useBoardStore.getState().createTask(todoCol.id, 'Original title') })
    return useBoardStore.getState().tasks[0]
  }

  it('updates the task title', () => {
    // Arrange
    const task = setupTask()

    // Act
    act(() => { useBoardStore.getState().updateTask(task.id, { title: 'Updated title' }) })

    // Assert
    const updated = useBoardStore.getState().tasks.find(t => t.id === task.id)!
    expect(updated.title).toBe('Updated title')
  })

  it('updates the task description', () => {
    // Arrange
    const task = setupTask()

    // Act
    act(() => { useBoardStore.getState().updateTask(task.id, { description: 'A new description' }) })

    // Assert
    const updated = useBoardStore.getState().tasks.find(t => t.id === task.id)!
    expect(updated.description).toBe('A new description')
  })

  it('sets updatedAt to a new ISO timestamp (>= original)', () => {
    // Arrange
    const task = setupTask()
    const originalUpdatedAt = new Date(task.updatedAt).getTime()

    // Act
    act(() => { useBoardStore.getState().updateTask(task.id, { title: 'Changed' }) })

    // Assert
    const updated = useBoardStore.getState().tasks.find(t => t.id === task.id)!
    expect(typeof updated.updatedAt).toBe('string')
    expect(new Date(updated.updatedAt).getTime()).toBeGreaterThanOrEqual(originalUpdatedAt)
  })

  it('does not change other tasks when one is updated', () => {
    // Arrange
    const { todoCol } = buildBoard()
    buildTasks(todoCol.id, ['Task A', 'Task B', 'Task C'])
    const taskB = useBoardStore.getState().tasks.find(t => t.title === 'Task B')!

    // Act
    act(() => { useBoardStore.getState().updateTask(taskB.id, { title: 'Task B Updated' }) })

    // Assert
    const { tasks } = useBoardStore.getState()
    expect(tasks.find(t => t.title === 'Task A')).toBeDefined()
    expect(tasks.find(t => t.title === 'Task C')).toBeDefined()
    expect(tasks).toHaveLength(3)
  })
})

// ─── deleteTask ───────────────────────────────────────────────────────────────

// Requirement: User can delete a task
// Scenario: Task deleted from detail panel
describe('User can delete a task', () => {
  function setupThreeTasks() {
    const { todoCol } = buildBoard()
    buildTasks(todoCol.id, ['Task A', 'Task B', 'Task C'])
    return todoCol.id
  }

  it('removes the task from the store', () => {
    // Arrange
    const columnId = setupThreeTasks()
    const taskB = useBoardStore.getState().tasks.find(t => t.title === 'Task B')!

    // Act
    act(() => { useBoardStore.getState().deleteTask(taskB.id) })

    // Assert
    const { tasks } = useBoardStore.getState()
    expect(tasks.find(t => t.id === taskB.id)).toBeUndefined()
    expect(tasks.filter(t => t.columnId === columnId)).toHaveLength(2)
  })

  it('renumbers remaining tasks sequentially from 0 after middle task deleted', () => {
    // Arrange
    const columnId = setupThreeTasks()
    const taskB = useBoardStore.getState().tasks.find(t => t.title === 'Task B')!

    // Act
    act(() => { useBoardStore.getState().deleteTask(taskB.id) })

    // Assert — Task A at 0, Task C at 1, no gap
    const { tasks } = useBoardStore.getState()
    const remaining = tasks
      .filter(t => t.columnId === columnId)
      .sort((a, b) => a.position - b.position)
    expect(remaining[0].title).toBe('Task A')
    expect(remaining[0].position).toBe(0)
    expect(remaining[1].title).toBe('Task C')
    expect(remaining[1].position).toBe(1)
  })

  it('renumbers remaining tasks with no gaps after first task deleted', () => {
    // Arrange
    const columnId = setupThreeTasks()
    const taskA = useBoardStore.getState().tasks.find(t => t.title === 'Task A')!

    // Act
    act(() => { useBoardStore.getState().deleteTask(taskA.id) })

    // Assert — B at 0, C at 1
    const { tasks } = useBoardStore.getState()
    const remaining = tasks
      .filter(t => t.columnId === columnId)
      .sort((a, b) => a.position - b.position)
    expect(remaining.map(t => t.position)).toEqual([0, 1])
    expect(remaining[0].title).toBe('Task B')
    expect(remaining[1].title).toBe('Task C')
  })

  it('column is empty after last task deleted', () => {
    // Arrange
    const { todoCol } = buildBoard()
    buildTasks(todoCol.id, ['Only task'])
    const task = useBoardStore.getState().tasks[0]

    // Act
    act(() => { useBoardStore.getState().deleteTask(task.id) })

    // Assert
    const { tasks } = useBoardStore.getState()
    expect(tasks.filter(t => t.columnId === todoCol.id)).toHaveLength(0)
  })
})

// ─── moveTask ─────────────────────────────────────────────────────────────────

// Requirement: User can move a task between columns via the Status dropdown
// Scenario: Task moves to target column on save
describe('User can move a task between columns via the Status dropdown', () => {
  function setupForMove() {
    const { todoCol, doingCol, doneCol } = buildBoard()
    buildTasks(todoCol.id, ['Task A', 'Task B', 'Task C'])
    return { todoCol, doingCol, doneCol }
  }

  it("changes the moved task's columnId to the target column", () => {
    // Arrange
    const { doingCol } = setupForMove()
    const taskB = useBoardStore.getState().tasks.find(t => t.title === 'Task B')!

    // Act
    act(() => { useBoardStore.getState().moveTask(taskB.id, doingCol.id) })

    // Assert
    const moved = useBoardStore.getState().tasks.find(t => t.id === taskB.id)!
    expect(moved.columnId).toBe(doingCol.id)
  })

  it('renumbers source column sequentially after move', () => {
    // Arrange
    const { todoCol, doingCol } = setupForMove()
    const taskA = useBoardStore.getState().tasks.find(t => t.title === 'Task A')!

    // Act
    act(() => { useBoardStore.getState().moveTask(taskA.id, doingCol.id) })

    // Assert — B at 0, C at 1 in Todo
    const { tasks } = useBoardStore.getState()
    const source = tasks
      .filter(t => t.columnId === todoCol.id)
      .sort((a, b) => a.position - b.position)
    expect(source).toHaveLength(2)
    expect(source[0].title).toBe('Task B')
    expect(source[0].position).toBe(0)
    expect(source[1].title).toBe('Task C')
    expect(source[1].position).toBe(1)
  })

  it('appends moved task at the bottom of the target column', () => {
    // Arrange
    const { doingCol } = setupForMove()
    buildTasks(doingCol.id, ['Existing Doing task'])
    const taskA = useBoardStore.getState().tasks.find(t => t.title === 'Task A')!

    // Act
    act(() => { useBoardStore.getState().moveTask(taskA.id, doingCol.id) })

    // Assert — Task A at position 1, after the existing Doing task at position 0
    const { tasks } = useBoardStore.getState()
    const target = tasks
      .filter(t => t.columnId === doingCol.id)
      .sort((a, b) => a.position - b.position)
    expect(target[target.length - 1].title).toBe('Task A')
    expect(target[target.length - 1].position).toBe(1)
  })

  it('no position gaps exist in source or target column after move', () => {
    // Arrange
    const { todoCol, doingCol } = setupForMove()
    const taskB = useBoardStore.getState().tasks.find(t => t.title === 'Task B')!

    // Act
    act(() => { useBoardStore.getState().moveTask(taskB.id, doingCol.id) })

    // Assert — both columns are sequential 0..N-1
    const { tasks } = useBoardStore.getState()
    const srcPositions = tasks
      .filter(t => t.columnId === todoCol.id)
      .sort((a, b) => a.position - b.position)
      .map(t => t.position)
    const tgtPositions = tasks
      .filter(t => t.columnId === doingCol.id)
      .sort((a, b) => a.position - b.position)
      .map(t => t.position)
    expect(srcPositions).toEqual([...Array(srcPositions.length).keys()])
    expect(tgtPositions).toEqual([...Array(tgtPositions.length).keys()])
  })

  it('is a no-op when moving to the same column', () => {
    // Requirement: Selecting the current column has no movement effect
    // Arrange
    const { todoCol } = setupForMove()
    const taskA = useBoardStore.getState().tasks.find(t => t.title === 'Task A')!
    const originalPosition = taskA.position

    // Act
    act(() => { useBoardStore.getState().moveTask(taskA.id, todoCol.id) })

    // Assert — task stays in same column at same position
    const after = useBoardStore.getState().tasks.find(t => t.id === taskA.id)!
    expect(after.columnId).toBe(todoCol.id)
    expect(after.position).toBe(originalPosition)
  })
})

// ─── reorderTask ──────────────────────────────────────────────────────────────

// Requirement: User can reorder tasks within a column
// Scenario: Move task up / Move task down
describe('User can reorder tasks within a column', () => {
  function setupThreeInOrder() {
    const { todoCol } = buildBoard()
    buildTasks(todoCol.id, ['Task A', 'Task B', 'Task C'])
    return todoCol.id
  }

  it('move up swaps the task with the task immediately above it', () => {
    // Arrange
    setupThreeInOrder()
    const taskB = useBoardStore.getState().tasks.find(t => t.title === 'Task B')!

    // Act
    act(() => { useBoardStore.getState().reorderTask(taskB.id, 'up') })

    // Assert — B at 0, A at 1, C at 2
    const { tasks } = useBoardStore.getState()
    expect(tasks.find(t => t.id === taskB.id)!.position).toBe(0)
    expect(tasks.find(t => t.title === 'Task A')!.position).toBe(1)
    expect(tasks.find(t => t.title === 'Task C')!.position).toBe(2)
  })

  it('move up is a no-op when task is already at position 0', () => {
    // Scenario: Move up has no effect at top position
    // Arrange
    setupThreeInOrder()
    const taskA = useBoardStore.getState().tasks.find(t => t.title === 'Task A')!

    // Act
    act(() => { useBoardStore.getState().reorderTask(taskA.id, 'up') })

    // Assert — all positions unchanged
    const { tasks } = useBoardStore.getState()
    expect(tasks.find(t => t.id === taskA.id)!.position).toBe(0)
    expect(tasks.find(t => t.title === 'Task B')!.position).toBe(1)
    expect(tasks.find(t => t.title === 'Task C')!.position).toBe(2)
  })

  it('move down swaps the task with the task immediately below it', () => {
    // Arrange
    setupThreeInOrder()
    const taskB = useBoardStore.getState().tasks.find(t => t.title === 'Task B')!

    // Act
    act(() => { useBoardStore.getState().reorderTask(taskB.id, 'down') })

    // Assert — A at 0, C at 1, B at 2
    const { tasks } = useBoardStore.getState()
    expect(tasks.find(t => t.title === 'Task A')!.position).toBe(0)
    expect(tasks.find(t => t.title === 'Task C')!.position).toBe(1)
    expect(tasks.find(t => t.id === taskB.id)!.position).toBe(2)
  })

  it('move down is a no-op when task is already at the bottom position', () => {
    // Scenario: Move down has no effect at bottom position
    // Arrange
    setupThreeInOrder()
    const taskC = useBoardStore.getState().tasks.find(t => t.title === 'Task C')!

    // Act
    act(() => { useBoardStore.getState().reorderTask(taskC.id, 'down') })

    // Assert — all positions unchanged
    const { tasks } = useBoardStore.getState()
    expect(tasks.find(t => t.title === 'Task A')!.position).toBe(0)
    expect(tasks.find(t => t.title === 'Task B')!.position).toBe(1)
    expect(tasks.find(t => t.id === taskC.id)!.position).toBe(2)
  })
})

// ─── renumberColumn helper (via delete/move behaviour) ────────────────────────

// Requirement: Tasks display in defined position order within a column
// Scenario: Position is sequential with no gaps
describe('Tasks display in defined position order within a column', () => {
  it('positions have no gaps after multiple tasks deleted from the same column', () => {
    // Arrange
    const { todoCol } = buildBoard()
    buildTasks(todoCol.id, ['Task A', 'Task B', 'Task C', 'Task D'])
    const taskA = useBoardStore.getState().tasks.find(t => t.title === 'Task A')!
    const taskC = useBoardStore.getState().tasks.find(t => t.title === 'Task C')!

    // Act
    act(() => {
      useBoardStore.getState().deleteTask(taskA.id)
      useBoardStore.getState().deleteTask(taskC.id)
    })

    // Assert — B and D remain at positions 0, 1 with no gaps
    const { tasks } = useBoardStore.getState()
    const remaining = tasks
      .filter(t => t.columnId === todoCol.id)
      .sort((a, b) => a.position - b.position)
    expect(remaining).toHaveLength(2)
    expect(remaining.map(t => t.position)).toEqual([0, 1])
  })

  it('source and target columns have no position gaps after a move', () => {
    // Arrange
    const { todoCol, doingCol } = buildBoard()
    buildTasks(todoCol.id,  ['Task A', 'Task B', 'Task C'])
    buildTasks(doingCol.id, ['Task D'])
    const taskB = useBoardStore.getState().tasks.find(t => t.title === 'Task B')!

    // Act
    act(() => { useBoardStore.getState().moveTask(taskB.id, doingCol.id) })

    // Assert — Todo: [0,1], Doing: [0,1]
    const { tasks } = useBoardStore.getState()
    const todoPos = tasks
      .filter(t => t.columnId === todoCol.id)
      .sort((a, b) => a.position - b.position)
      .map(t => t.position)
    const doingPos = tasks
      .filter(t => t.columnId === doingCol.id)
      .sort((a, b) => a.position - b.position)
      .map(t => t.position)
    expect(todoPos).toEqual([0, 1])
    expect(doingPos).toEqual([0, 1])
  })
})
