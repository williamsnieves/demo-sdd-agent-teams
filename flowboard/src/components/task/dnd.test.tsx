// Requirement: Task card is draggable
// Scenarios: Drag starts on a task card, Drag ends without a valid drop

import { render, fireEvent } from '@testing-library/react'
import { useBoardStore } from '../../store/useBoardStore'
import { useUIStore } from '../../store/useUIStore'
import TaskCard from './TaskCard'
import type { Task } from '../../types'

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

function makeDataTransfer() {
  return {
    setData: vi.fn(),
    getData: vi.fn(),
    effectAllowed: '' as DataTransfer['effectAllowed'],
    dropEffect: '' as DataTransfer['dropEffect'],
  }
}

beforeEach(() => {
  localStorage.clear()
  useBoardStore.setState({ boards: [], columns: [], tasks: [], activeBoardId: null })
  useUIStore.setState({ selectedTaskId: null })
})

// ─── TaskCard drag source ──────────────────────────────────────────────────────

describe('Task card is draggable', () => {
  it('Drag starts on a task card — setData called with task id', () => {
    // Arrange
    const task = makeTask({ id: 'task-dnd-01' })
    const mockDataTransfer = makeDataTransfer()
    const { container } = render(<TaskCard task={task} />)
    const card = container.firstChild as HTMLElement

    // Act
    fireEvent.dragStart(card, { dataTransfer: mockDataTransfer })

    // Assert
    expect(mockDataTransfer.setData).toHaveBeenCalledWith('text/plain', 'task-dnd-01')
  })

  it('Drag starts on a task card — card gets opacity-50 class while dragging', () => {
    // Arrange
    const task = makeTask({ id: 'task-dnd-01' })
    const mockDataTransfer = makeDataTransfer()
    const { container } = render(<TaskCard task={task} />)
    const card = container.firstChild as HTMLElement

    // Act
    fireEvent.dragStart(card, { dataTransfer: mockDataTransfer })

    // Assert
    expect(card.classList.contains('opacity-50')).toBe(true)
  })

  it('Drag ends without a valid drop — opacity-50 class is removed', () => {
    // Arrange
    const task = makeTask({ id: 'task-dnd-01' })
    const mockDataTransfer = makeDataTransfer()
    const { container } = render(<TaskCard task={task} />)
    const card = container.firstChild as HTMLElement
    fireEvent.dragStart(card, { dataTransfer: mockDataTransfer })

    // Act
    fireEvent.dragEnd(card)

    // Assert
    expect(card.classList.contains('opacity-50')).toBe(false)
  })

  it('card has draggable attribute set to true', () => {
    // Arrange
    const task = makeTask()

    // Act
    const { container } = render(<TaskCard task={task} />)
    const card = container.firstChild as HTMLElement

    // Assert
    expect(card.getAttribute('draggable')).toBe('true')
  })
})
