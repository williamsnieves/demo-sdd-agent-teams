// Requirement: Column is a valid drop zone
// Requirement: Dropping a card moves it to the target column
// Scenarios: 3.2 drop onto different column, 3.3 same-column no-op, 3.4 dragenter/dragleave depth counter

import { render, fireEvent } from '@testing-library/react'
import { useBoardStore } from '../../store/useBoardStore'
import { useUIStore } from '../../store/useUIStore'
import Column from './Column'
import type { Task, Column as ColumnType } from '../../types'

// ─── Fixtures ─────────────────────────────────────────────────────────────────

function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: 'task-dnd-01',
    boardId: 'b1',
    columnId: 'c1',
    title: 'Draggable Task',
    position: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  }
}

function makeColumn(overrides: Partial<ColumnType> = {}): ColumnType {
  return { id: 'c1', boardId: 'b1', name: 'Todo', position: 0, ...overrides }
}

function makeDataTransfer(taskId: string) {
  return {
    setData: vi.fn(),
    getData: vi.fn().mockReturnValue(taskId),
    effectAllowed: '' as DataTransfer['effectAllowed'],
    dropEffect: '' as DataTransfer['dropEffect'],
  }
}

beforeEach(() => {
  localStorage.clear()
  useBoardStore.setState({ boards: [], columns: [], tasks: [], activeBoardId: null })
  useUIStore.setState({ selectedTaskId: null })
})

// ─── Task 3.2 — Drop card onto different column ───────────────────────────────

describe('Dropping a card moves it to the target column', () => {
  it('Drop card onto a different column — moveTask called with correct taskId and targetColumnId', () => {
    // Arrange
    const todoColumn = makeColumn({ id: 'c1', name: 'Todo', position: 0 })
    const doingColumn = makeColumn({ id: 'c2', name: 'Doing', position: 1 })
    const task = makeTask({ id: 'task-dnd-01', columnId: 'c1' })

    // Replace moveTask with a fresh vi.fn() to get clean call isolation
    // (vi.spyOn propagates through zustand state spreads; vi.fn() replacement avoids that)
    const moveTaskSpy = vi.fn()
    useBoardStore.setState({
      tasks: [task],
      columns: [todoColumn, doingColumn],
      boards: [],
      activeBoardId: null,
      moveTask: moveTaskSpy,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- partial mock with function override not covered by public state type
    } as any)

    const mockDataTransfer = makeDataTransfer('task-dnd-01')
    const { container } = render(<Column column={doingColumn} />)
    const columnEl = container.firstChild as HTMLElement

    // Act
    fireEvent.dragOver(columnEl, { dataTransfer: mockDataTransfer })
    fireEvent.drop(columnEl, { dataTransfer: mockDataTransfer })

    // Assert
    expect(moveTaskSpy).toHaveBeenCalledWith('task-dnd-01', 'c2')
  })

  // ─── Task 3.3 — Same-column drop is a no-op ───────────────────────────────────

  it('Drop card onto the same column — moveTask is NOT called', () => {
    // Arrange
    const todoColumn = makeColumn({ id: 'c1', name: 'Todo', position: 0 })
    const task = makeTask({ id: 'task-dnd-01', columnId: 'c1' })

    // Fresh vi.fn() per test — no call history bleeds from prior tests
    const moveTaskSpy = vi.fn()
    useBoardStore.setState({
      tasks: [task],
      columns: [todoColumn],
      boards: [],
      activeBoardId: null,
      moveTask: moveTaskSpy,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- partial mock with function override not covered by public state type
    } as any)

    const mockDataTransfer = makeDataTransfer('task-dnd-01')
    const { container } = render(<Column column={todoColumn} />)
    const columnEl = container.firstChild as HTMLElement

    // Act
    fireEvent.dragOver(columnEl, { dataTransfer: mockDataTransfer })
    fireEvent.drop(columnEl, { dataTransfer: mockDataTransfer })

    // Assert — component-level guard prevents call for same-column drops
    expect(moveTaskSpy).not.toHaveBeenCalled()
  })
})

// ─── Task 3.4 — dragenter/dragleave depth counter ─────────────────────────────

describe('Column is a valid drop zone', () => {
  it('Card dragged over a column — column displays drop-zone highlight', () => {
    // Arrange
    const column = makeColumn({ id: 'c1', name: 'Todo', position: 0 })
    useBoardStore.setState({ tasks: [], columns: [column], boards: [], activeBoardId: null })

    const { container } = render(<Column column={column} />)
    const columnEl = container.firstChild as HTMLElement

    // Act
    fireEvent.dragEnter(columnEl)

    // Assert — ring-2 and ring-blue-400 classes mark the active drop zone
    expect(columnEl.classList.contains('ring-2')).toBe(true)
    expect(columnEl.classList.contains('ring-blue-400')).toBe(true)
    expect(columnEl.classList.contains('bg-blue-50')).toBe(true)
  })

  it('isDragOver stays true when dragleave fires from a nested child element', () => {
    // Arrange — render with a task so ColumnHeader has a child element to interact with
    const column = makeColumn({ id: 'c1', name: 'Todo', position: 0 })
    const task = makeTask({ id: 'task-dnd-01', columnId: 'c1' })
    useBoardStore.setState({ tasks: [task], columns: [column], boards: [], activeBoardId: null })

    const { container } = render(<Column column={column} />)
    const columnEl = container.firstChild as HTMLElement

    // Get the first direct child element (ColumnHeader's root div)
    const childEl = columnEl.children[0] as HTMLElement

    // Simulate entering the column (depth 0→1, isDragOver=true)
    fireEvent.dragEnter(columnEl)
    // Simulate entering a nested child (bubbles → column depth 1→2)
    fireEvent.dragEnter(childEl)

    // Act — dragleave from nested child (bubbles → column depth 2→1; isDragOver should stay true)
    fireEvent.dragLeave(childEl)

    // Assert — highlight still present (not prematurely cleared)
    expect(columnEl.classList.contains('ring-2')).toBe(true)
    expect(columnEl.classList.contains('ring-blue-400')).toBe(true)
  })

  it('Card dragged away without dropping — column highlight removed on final leave', () => {
    // Arrange
    const column = makeColumn({ id: 'c1', name: 'Todo', position: 0 })
    useBoardStore.setState({ tasks: [], columns: [column], boards: [], activeBoardId: null })

    const { container } = render(<Column column={column} />)
    const columnEl = container.firstChild as HTMLElement

    fireEvent.dragEnter(columnEl)
    expect(columnEl.classList.contains('ring-2')).toBe(true) // confirm highlight is on

    // Act — final dragleave from the column root (depth 1→0, isDragOver=false)
    fireEvent.dragLeave(columnEl)

    // Assert — highlight removed
    expect(columnEl.classList.contains('ring-2')).toBe(false)
    expect(columnEl.classList.contains('ring-blue-400')).toBe(false)
    expect(columnEl.classList.contains('bg-blue-50')).toBe(false)
  })
})
