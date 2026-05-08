// Requirement: User can view and create tasks within a column
// Scenario: Task card display, task list ordering, quick-add flow, empty state

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useBoardStore } from '../../store/useBoardStore'
import { useUIStore } from '../../store/useUIStore'
import TaskCard from './TaskCard'
import TaskList from './TaskList'
import AddTaskButton from './AddTaskButton'
import type { Task } from '../../types'

function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: 't1',
    boardId: 'b1',
    columnId: 'c1',
    title: 'Test Task',
    position: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  }
}

beforeEach(() => {
  localStorage.clear()
  useBoardStore.setState({ boards: [], columns: [], tasks: [], activeBoardId: null })
  useUIStore.setState({ selectedTaskId: null })
})

// ─── TaskCard ─────────────────────────────────────────────────────────────────

// Requirement: Task card displays task title and is clickable
describe('Task card displays task title and is clickable', () => {
  it('renders the task title', () => {
    // Arrange
    const task = makeTask({ title: 'Write tests' })

    // Act
    render(<TaskCard task={task} />)

    // Assert
    expect(screen.getByText('Write tests')).toBeInTheDocument()
  })

  it('has bg-white class', () => {
    // Arrange
    const task = makeTask()

    // Act
    const { container } = render(<TaskCard task={task} />)
    const card = container.firstChild as HTMLElement

    // Assert
    expect(card.classList.contains('bg-white')).toBe(true)
  })

  it('has rounded-lg and shadow-sm classes', () => {
    // Arrange
    const task = makeTask()

    // Act
    const { container } = render(<TaskCard task={task} />)
    const card = container.firstChild as HTMLElement

    // Assert
    expect(card.classList.contains('rounded-lg')).toBe(true)
    expect(card.classList.contains('shadow-sm')).toBe(true)
  })

  it('has p-3 and cursor-pointer classes', () => {
    // Arrange
    const task = makeTask()

    // Act
    const { container } = render(<TaskCard task={task} />)
    const card = container.firstChild as HTMLElement

    // Assert
    expect(card.classList.contains('p-3')).toBe(true)
    expect(card.classList.contains('cursor-pointer')).toBe(true)
  })

  it('clicking the card sets selectedTaskId in UIStore', async () => {
    // Arrange
    const task = makeTask({ id: 'task-42' })
    const user = userEvent.setup()

    // Act
    render(<TaskCard task={task} />)
    await user.click(screen.getByText('Test Task'))

    // Assert
    expect(useUIStore.getState().selectedTaskId).toBe('task-42')
  })
})

// ─── TaskList ─────────────────────────────────────────────────────────────────

// Requirement: Tasks display in defined position order within a column
describe('Tasks display in defined position order within a column', () => {
  it('renders all tasks for a column', () => {
    // Arrange
    const tasks = [
      makeTask({ id: 't1', title: 'First', position: 0, columnId: 'c1' }),
      makeTask({ id: 't2', title: 'Second', position: 1, columnId: 'c1' }),
      makeTask({ id: 't3', title: 'Third', position: 2, columnId: 'c1' }),
    ]
    useBoardStore.setState({ tasks })

    // Act
    render(<TaskList columnId="c1" />)

    // Assert
    expect(screen.getByText('First')).toBeInTheDocument()
    expect(screen.getByText('Second')).toBeInTheDocument()
    expect(screen.getByText('Third')).toBeInTheDocument()
  })

  it('renders no task cards when the column has no tasks', () => {
    // Arrange — no tasks in store

    // Act
    render(<TaskList columnId="c1" />)

    // Assert
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
  })

  it('does not render tasks belonging to other columns', () => {
    // Arrange
    const tasks = [
      makeTask({ id: 't1', title: 'Mine', position: 0, columnId: 'c1' }),
      makeTask({ id: 't2', title: 'Other', position: 0, columnId: 'c2' }),
    ]
    useBoardStore.setState({ tasks })

    // Act
    render(<TaskList columnId="c1" />)

    // Assert
    expect(screen.getByText('Mine')).toBeInTheDocument()
    expect(screen.queryByText('Other')).not.toBeInTheDocument()
  })
})

// ─── AddTaskButton & quick-add ────────────────────────────────────────────────

// Requirement: User can create a task with a required title
describe('User can create a task with a required title via quick-add', () => {
  it('renders a "+ Add Task" button', () => {
    // Arrange

    // Act
    render(<AddTaskButton columnId="c1" />)

    // Assert
    expect(screen.getByRole('button', { name: /\+ Add Task/i })).toBeInTheDocument()
  })

  it('clicking the button shows the quick-add input', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<AddTaskButton columnId="c1" />)

    // Act
    await user.click(screen.getByRole('button', { name: /\+ Add Task/i }))

    // Assert
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('pressing Enter with a valid title creates a task and clears input', async () => {
    // Arrange
    useBoardStore.setState({ boards: [], columns: [], tasks: [] })
    const user = userEvent.setup()
    render(<AddTaskButton columnId="c1" />)
    await user.click(screen.getByRole('button', { name: /\+ Add Task/i }))
    const input = screen.getByRole('textbox')

    // Act
    await user.type(input, 'New task{Enter}')

    // Assert
    expect(useBoardStore.getState().tasks).toHaveLength(1)
    expect(useBoardStore.getState().tasks[0].title).toBe('New task')
  })

  it('pressing Enter with empty title shows inline error', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<AddTaskButton columnId="c1" />)
    await user.click(screen.getByRole('button', { name: /\+ Add Task/i }))
    const input = screen.getByRole('textbox')

    // Act
    await user.type(input, '{Enter}')

    // Assert
    expect(screen.getByText(/title is required/i)).toBeInTheDocument()
  })

  it('pressing Enter with empty title does not create a task', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<AddTaskButton columnId="c1" />)
    await user.click(screen.getByRole('button', { name: /\+ Add Task/i }))
    const input = screen.getByRole('textbox')

    // Act
    await user.type(input, '{Enter}')

    // Assert
    expect(useBoardStore.getState().tasks).toHaveLength(0)
  })

  it('blurring with a non-empty title creates the task', async () => {
    // Arrange
    useBoardStore.setState({ boards: [], columns: [], tasks: [] })
    const user = userEvent.setup()
    const { container } = render(
      <div>
        <AddTaskButton columnId="c1" />
        <button>outside</button>
      </div>
    )
    await user.click(container.querySelector('button')!)
    const input = screen.getByRole('textbox')

    // Act
    await user.type(input, 'Blur task')
    await user.click(screen.getByRole('button', { name: /outside/i }))

    // Assert
    expect(useBoardStore.getState().tasks).toHaveLength(1)
    expect(useBoardStore.getState().tasks[0].title).toBe('Blur task')
  })
})
