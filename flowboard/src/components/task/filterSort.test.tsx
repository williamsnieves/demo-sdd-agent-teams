// Requirement: TaskList filter logic (task 6.3)
// Requirement: TaskList sort logic (task 6.4)

import { render, screen } from '@testing-library/react'
import { useBoardStore } from '../../store/useBoardStore'
import { useUIStore } from '../../store/useUIStore'
import TaskList from './TaskList'
import type { Task } from '../../types'

// ─── Fixture helper ───────────────────────────────────────────────────────────

function makeTask(overrides: Partial<Task> & Pick<Task, 'id' | 'title'>): Task {
  return {
    boardId: 'b1',
    columnId: 'col1',
    priority: 'medium',
    position: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  }
}

beforeEach(() => {
  localStorage.clear()
  useBoardStore.setState({ boards: [], columns: [], tasks: [], activeBoardId: null })
  useUIStore.setState({
    selectedTaskId: null,
    filterPriorities: new Set(),
    filterText: '',
    sortMode: 'position',
    viewMode: 'kanban',
  })
})

// ─── Requirement: TaskList filter logic ───────────────────────────────────────

describe('TaskList filter logic', () => {
  it('no filter shows all tasks', () => {
    // Arrange
    const tasks = [
      makeTask({ id: 't1', title: 'Alpha Task', position: 0, priority: 'high' }),
      makeTask({ id: 't2', title: 'Beta Task',  position: 1, priority: 'medium' }),
      makeTask({ id: 't3', title: 'Gamma Task', position: 2, priority: 'low' }),
    ]
    useBoardStore.setState({ tasks })
    // filterPriorities is empty Set, filterText is '' — no active filter

    // Act
    render(<TaskList columnId="col1" />)

    // Assert
    expect(screen.getByText('Alpha Task')).toBeInTheDocument()
    expect(screen.getByText('Beta Task')).toBeInTheDocument()
    expect(screen.getByText('Gamma Task')).toBeInTheDocument()
  })

  it('priority filter hides non-matching tasks', () => {
    // Arrange
    const tasks = [
      makeTask({ id: 't1', title: 'High Task',   position: 0, priority: 'high' }),
      makeTask({ id: 't2', title: 'Medium Task', position: 1, priority: 'medium' }),
      makeTask({ id: 't3', title: 'Low Task',    position: 2, priority: 'low' }),
    ]
    useBoardStore.setState({ tasks })
    useUIStore.setState({ filterPriorities: new Set(['high']) })

    // Act
    render(<TaskList columnId="col1" />)

    // Assert
    expect(screen.getByText('High Task')).toBeInTheDocument()
    expect(screen.queryByText('Medium Task')).not.toBeInTheDocument()
    expect(screen.queryByText('Low Task')).not.toBeInTheDocument()
  })

  it('text filter hides non-matching titles', () => {
    // Arrange
    const tasks = [
      makeTask({ id: 't1', title: 'Design system', position: 0 }),
      makeTask({ id: 't2', title: 'Write tests',   position: 1 }),
      makeTask({ id: 't3', title: 'Deploy app',    position: 2 }),
    ]
    useBoardStore.setState({ tasks })
    useUIStore.setState({ filterText: 'design' })

    // Act
    render(<TaskList columnId="col1" />)

    // Assert
    expect(screen.getByText('Design system')).toBeInTheDocument()
    expect(screen.queryByText('Write tests')).not.toBeInTheDocument()
    expect(screen.queryByText('Deploy app')).not.toBeInTheDocument()
  })

  it('priority and text filters combine with AND logic', () => {
    // Arrange
    const tasks = [
      makeTask({ id: 't1', title: 'Design system', priority: 'high',   position: 0 }),
      makeTask({ id: 't2', title: 'Design docs',   priority: 'low',    position: 1 }),
      makeTask({ id: 't3', title: 'Write tests',   priority: 'high',   position: 2 }),
    ]
    useBoardStore.setState({ tasks })
    // Only tasks matching BOTH high priority AND containing 'design' should show
    useUIStore.setState({ filterPriorities: new Set(['high']), filterText: 'design' })

    // Act
    render(<TaskList columnId="col1" />)

    // Assert
    expect(screen.getByText('Design system')).toBeInTheDocument()     // high + 'design' ✓
    expect(screen.queryByText('Design docs')).not.toBeInTheDocument() // low priority ✗
    expect(screen.queryByText('Write tests')).not.toBeInTheDocument() // no 'design' ✗
  })
})

// ─── Requirement: TaskList sort logic ─────────────────────────────────────────

describe('TaskList sort logic', () => {
  it('position sort renders tasks in position order', () => {
    // Arrange
    const tasks = [
      makeTask({ id: 't1', title: 'Pos Two',   position: 2 }),
      makeTask({ id: 't2', title: 'Pos Zero',  position: 0 }),
      makeTask({ id: 't3', title: 'Pos One',   position: 1 }),
    ]
    useBoardStore.setState({ tasks })
    useUIStore.setState({ sortMode: 'position' })

    // Act
    render(<TaskList columnId="col1" />)

    // Assert — DOM order: Pos Zero → Pos One → Pos Two
    const zero = screen.getByText('Pos Zero')
    const one  = screen.getByText('Pos One')
    const two  = screen.getByText('Pos Two')
    expect(zero.compareDocumentPosition(one) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(one.compareDocumentPosition(two) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('priority sort orders tasks high to low', () => {
    // Arrange — deliberately scrambled positions to isolate the sort
    const tasks = [
      makeTask({ id: 't1', title: 'Low Task',    priority: 'low',    position: 0 }),
      makeTask({ id: 't2', title: 'High Task',   priority: 'high',   position: 1 }),
      makeTask({ id: 't3', title: 'Medium Task', priority: 'medium', position: 2 }),
    ]
    useBoardStore.setState({ tasks })
    useUIStore.setState({ sortMode: 'priority' })

    // Act
    render(<TaskList columnId="col1" />)

    // Assert — DOM order: High → Medium → Low
    const high   = screen.getByText('High Task')
    const medium = screen.getByText('Medium Task')
    const low    = screen.getByText('Low Task')
    expect(high.compareDocumentPosition(medium) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(medium.compareDocumentPosition(low) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('due date sort orders tasks earliest first', () => {
    // Arrange — all tasks have due dates; positions are scrambled
    const tasks = [
      makeTask({ id: 't1', title: 'Due Last',  dueDate: '2026-12-01', position: 0 }),
      makeTask({ id: 't2', title: 'Due First', dueDate: '2026-01-15', position: 1 }),
      makeTask({ id: 't3', title: 'Due Mid',   dueDate: '2026-06-30', position: 2 }),
    ]
    useBoardStore.setState({ tasks })
    useUIStore.setState({ sortMode: 'due-date' })

    // Act
    render(<TaskList columnId="col1" />)

    // Assert — DOM order: Due First → Due Mid → Due Last
    const first = screen.getByText('Due First')
    const mid   = screen.getByText('Due Mid')
    const last  = screen.getByText('Due Last')
    expect(first.compareDocumentPosition(mid)  & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(mid.compareDocumentPosition(last)   & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('due date sort puts undated tasks at bottom', () => {
    // Arrange
    const tasks = [
      makeTask({ id: 't1', title: 'No Date',    dueDate: undefined,    position: 0 }),
      makeTask({ id: 't2', title: 'Has Date',   dueDate: '2026-03-01', position: 1 }),
    ]
    useBoardStore.setState({ tasks })
    useUIStore.setState({ sortMode: 'due-date' })

    // Act
    render(<TaskList columnId="col1" />)

    // Assert — Has Date appears before No Date in DOM
    const dated   = screen.getByText('Has Date')
    const undated = screen.getByText('No Date')
    expect(dated.compareDocumentPosition(undated) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
})
