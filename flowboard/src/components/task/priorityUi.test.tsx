// Requirement: TaskCard displays priority badge and due date (spec task 6.4)
// Requirement: AddTaskButton quick-add passes priority and due date (spec task 6.5)
// Requirement: TaskDetailPanel handles priority and due date fields (spec task 6.6)

import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useBoardStore } from '../../store/useBoardStore'
import { useUIStore } from '../../store/useUIStore'
import TaskCard from './TaskCard'
import AddTaskButton from './AddTaskButton'
import TaskDetailPanel from './TaskDetailPanel'
import type { Task, Column } from '../../types'
import { PRIORITY_STYLES } from '../../types'

// ─── Fixtures ─────────────────────────────────────────────────────────────────

function makeColumn(overrides: Partial<Column> = {}): Column {
  return { id: 'c1', boardId: 'b1', name: 'Todo', position: 0, ...overrides }
}

function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: 'task-abcdef01',
    boardId: 'b1',
    columnId: 'c1',
    title: 'Sample Task',
    priority: 'medium',
    position: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  }
}

/** Three-column setup reused across panel tests */
const threeColumns: Column[] = [
  makeColumn({ id: 'c1', name: 'Todo',  position: 0 }),
  makeColumn({ id: 'c2', name: 'Doing', position: 1 }),
  makeColumn({ id: 'c3', name: 'Done',  position: 2 }),
]

afterEach(cleanup)

beforeEach(() => {
  localStorage.clear()
  useBoardStore.setState({
    boards: [],
    columns: [],
    tasks: [],
    activeBoardId: null,
    version: '1',
  })
  useUIStore.setState({ selectedTaskId: null })
})

// ─── Task 6.4 — TaskCard displays priority badge and due date ─────────────────

describe('TaskCard displays priority badge and due date', () => {
  it('renders priority badge with correct colour class', () => {
    // Arrange
    const task = makeTask({ priority: 'high' })
    // PRIORITY_STYLES.high = 'bg-red-100 text-red-700'
    const highClass = PRIORITY_STYLES.high.split(' ')[0] // 'bg-red-100'

    // Act
    const { container } = render(<TaskCard task={task} />)

    // Assert — a badge element carrying the high-priority background class exists
    const badge = container.querySelector(`.${highClass}`)
    expect(badge).toBeInTheDocument()
  })

  it('renders due date label when dueDate is set', () => {
    // Arrange
    const task = makeTask({ dueDate: '2026-12-31' })

    // Act
    render(<TaskCard task={task} />)

    // Assert — the ISO date string is visible somewhere on the card
    expect(screen.getByText(/2026-12-31/)).toBeInTheDocument()
  })

  it('does not render due date label when dueDate is undefined', () => {
    // Arrange
    const task = makeTask({ dueDate: undefined })

    // Act
    render(<TaskCard task={task} />)

    // Assert — no date-related text rendered on the card
    expect(screen.queryByText(/due/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/\d{4}-\d{2}-\d{2}/)).not.toBeInTheDocument()
  })
})

// ─── Task 6.5 — AddTaskButton quick-add passes priority and due date ──────────

describe('AddTaskButton quick-add passes priority and due date', () => {
  /** Seed a minimal board + column so createTask can resolve boardId */
  function seedStore() {
    const now = new Date().toISOString()
    useBoardStore.setState({
      boards: [{ id: 'b1', name: 'Board', color: 'blue', createdAt: now }],
      columns: [{ id: 'c1', boardId: 'b1', name: 'Todo', position: 0 }],
      tasks: [],
      activeBoardId: 'b1',
      version: '1',
    })
  }

  it('submitting with High priority calls createTask with high', async () => {
    // Arrange
    seedStore()
    const user = userEvent.setup()
    render(<AddTaskButton columnId="c1" />)
    await user.click(screen.getByRole('button', { name: /\+ Add Task/i }))

    // Act — select High priority, type a title and submit
    const prioritySelect = screen.getByRole('combobox', { name: /priority/i })
    await user.selectOptions(prioritySelect, 'high')
    await user.type(screen.getByPlaceholderText(/task title/i), 'New task{Enter}')

    // Assert
    const task = useBoardStore.getState().tasks[0]
    expect(task.priority).toBe('high')
  })

  it('submitting with due date passes correct string to createTask', async () => {
    // Arrange
    seedStore()
    const user = userEvent.setup()
    render(<AddTaskButton columnId="c1" />)
    await user.click(screen.getByRole('button', { name: /\+ Add Task/i }))

    // Act — fill in due date, type title and submit
    const dateInput = screen.getByLabelText(/due date/i)
    await user.type(dateInput, '2026-12-31')
    await user.type(screen.getByPlaceholderText(/task title/i), 'New task{Enter}')

    // Assert
    const task = useBoardStore.getState().tasks[0]
    expect(task.dueDate).toBe('2026-12-31')
  })

  it('submitting without changing priority defaults to medium', async () => {
    // Arrange
    seedStore()
    const user = userEvent.setup()
    render(<AddTaskButton columnId="c1" />)
    await user.click(screen.getByRole('button', { name: /\+ Add Task/i }))

    // Act — type title and submit without touching the priority selector
    await user.type(screen.getByPlaceholderText(/task title/i), 'New task{Enter}')

    // Assert
    const task = useBoardStore.getState().tasks[0]
    expect(task.priority).toBe('medium')
  })
})

// ─── Task 6.6 — TaskDetailPanel priority and due date fields ──────────────────

describe('TaskDetailPanel handles priority and due date fields', () => {
  it('priority dropdown pre-filled with task priority', () => {
    // Arrange
    const task = makeTask({ priority: 'high' })
    useBoardStore.setState({ boards: [], columns: threeColumns, tasks: [task], activeBoardId: null, version: '1' })
    useUIStore.setState({ selectedTaskId: 'task-abcdef01' })

    // Act
    render(<TaskDetailPanel />)

    // Assert — priority combobox is pre-selected to 'high'
    const prioritySelect = screen.getByRole('combobox', { name: /priority/i }) as HTMLSelectElement
    expect(prioritySelect.value).toBe('high')
  })

  it('Save Changes calls updateTask with updated priority and dueDate', async () => {
    // Arrange
    const task = makeTask({ priority: 'medium', dueDate: undefined })
    useBoardStore.setState({ boards: [], columns: threeColumns, tasks: [task], activeBoardId: null, version: '1' })
    useUIStore.setState({ selectedTaskId: 'task-abcdef01' })
    const user = userEvent.setup()
    render(<TaskDetailPanel />)

    // Act — change priority to low, add a due date, then save
    const prioritySelect = screen.getByRole('combobox', { name: /priority/i })
    await user.selectOptions(prioritySelect, 'low')
    const dateInput = screen.getByLabelText(/due date/i)
    await user.type(dateInput, '2026-06-15')
    await user.click(screen.getByRole('button', { name: /save changes/i }))

    // Assert — store task reflects both updated values
    const updated = useBoardStore.getState().tasks.find(t => t.id === 'task-abcdef01')!
    expect(updated.priority).toBe('low')
    expect(updated.dueDate).toBe('2026-06-15')
  })

  it('clearing due date field passes undefined to updateTask', async () => {
    // Arrange
    const task = makeTask({ priority: 'medium', dueDate: '2026-06-15' })
    useBoardStore.setState({ boards: [], columns: threeColumns, tasks: [task], activeBoardId: null, version: '1' })
    useUIStore.setState({ selectedTaskId: 'task-abcdef01' })
    const user = userEvent.setup()
    render(<TaskDetailPanel />)

    // Act — clear the due date input and save
    const dateInput = screen.getByLabelText(/due date/i)
    await user.clear(dateInput)
    await user.click(screen.getByRole('button', { name: /save changes/i }))

    // Assert — task.dueDate is undefined after clearing
    const updated = useBoardStore.getState().tasks.find(t => t.id === 'task-abcdef01')!
    expect(updated.dueDate).toBeUndefined()
  })
})
