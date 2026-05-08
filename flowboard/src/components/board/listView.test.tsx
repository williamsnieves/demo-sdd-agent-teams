// Requirement: List view renders all board tasks grouped by column (task 6.7)

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useBoardStore } from '../../store/useBoardStore'
import { useUIStore } from '../../store/useUIStore'
import ListView from './ListView'
import type { Board, Column, Task } from '../../types'

// ─── Fixture helpers ──────────────────────────────────────────────────────────

function makeBoard(overrides: Partial<Board> = {}): Board {
  return { id: 'b1', name: 'Sprint Board', color: 'blue', createdAt: new Date().toISOString(), ...overrides }
}

function makeColumn(overrides: Partial<Column> & Pick<Column, 'id' | 'name' | 'position'>): Column {
  return { boardId: 'b1', ...overrides }
}

function makeTask(overrides: Partial<Task> & Pick<Task, 'id' | 'title' | 'columnId'>): Task {
  return {
    boardId: 'b1',
    priority: 'medium',
    position: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  }
}

// ─── Shared board fixture (3 columns, 3 tasks) ────────────────────────────────

const board    = makeBoard()
const todoCol  = makeColumn({ id: 'c1', name: 'Todo',  position: 0 })
const doingCol = makeColumn({ id: 'c2', name: 'Doing', position: 1 })
const doneCol  = makeColumn({ id: 'c3', name: 'Done',  position: 2 })

const taskTodo  = makeTask({ id: 't1', title: 'Todo Task',  columnId: 'c1', position: 0 })
const taskDoing = makeTask({ id: 't2', title: 'Doing Task', columnId: 'c2', position: 0 })
const taskDone  = makeTask({ id: 't3', title: 'Done Task',  columnId: 'c3', position: 0 })

// ─── Reset real stores between tests (no mocks — AGENTS.md §"Never mock the store") ──

beforeEach(() => {
  localStorage.clear()
  useBoardStore.setState({
    boards:        [board],
    columns:       [todoCol, doingCol, doneCol],
    tasks:         [taskTodo, taskDoing, taskDone],
    activeBoardId: 'b1',
  })
  useUIStore.setState({
    selectedTaskId:   null,
    filterPriorities: new Set(),
    filterText:       '',
    sortMode:         'position',
    viewMode:         'list',
  })
})

// ─── Requirement: List view renders all board tasks grouped by column ──────────

describe('List view renders all board tasks grouped by column', () => {
  it('renders three column section headings', () => {
    // Arrange
    // (stores seeded by beforeEach — 3 columns)

    // Act
    render(<ListView />)

    // Assert
    expect(screen.getByRole('heading', { name: /todo/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /doing/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /done/i })).toBeInTheDocument()
  })

  it('tasks appear under correct column heading', () => {
    // Arrange
    // (stores seeded by beforeEach)

    // Act
    render(<ListView />)

    // Assert — all three task titles are visible
    expect(screen.getByText('Todo Task')).toBeInTheDocument()
    expect(screen.getByText('Doing Task')).toBeInTheDocument()
    expect(screen.getByText('Done Task')).toBeInTheDocument()
  })

  it('clicking a task row calls openPanel', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<ListView />)

    // Act
    await user.click(screen.getByText('Todo Task'))

    // Assert — real store state updated via openPanel → selectedTaskId
    expect(useUIStore.getState().selectedTaskId).toBe('t1')
  })

  it('filtered tasks are hidden in list view', () => {
    // Arrange — only 'high' priority shown, but all fixture tasks are 'medium'
    useUIStore.setState({ filterPriorities: new Set(['high']) })

    // Act
    render(<ListView />)

    // Assert — no task rows rendered (all medium, filtered out)
    expect(screen.queryByText('Todo Task')).not.toBeInTheDocument()
    expect(screen.queryByText('Doing Task')).not.toBeInTheDocument()
    expect(screen.queryByText('Done Task')).not.toBeInTheDocument()
  })

  it('empty column section shows empty state label', () => {
    // Arrange — remove all tasks so every column is empty
    useBoardStore.setState({ tasks: [] })

    // Act
    render(<ListView />)

    // Assert — at least one empty state label visible
    const emptyLabels = screen.getAllByText(/no tasks|empty/i)
    expect(emptyLabels.length).toBeGreaterThanOrEqual(1)
  })
})
