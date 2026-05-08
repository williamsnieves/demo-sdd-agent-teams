// Requirement: User can view and edit a task via the right-side detail panel
// Scenario: Panel open/close, title edit, status change, description, reorder, save, delete

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useBoardStore } from '../../store/useBoardStore'
import { useUIStore } from '../../store/useUIStore'
import TaskDetailPanel from './TaskDetailPanel'
import type { Task, Column } from '../../types'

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

function setup({
  tasks = [makeTask()],
  columns = [
    makeColumn({ id: 'c1', name: 'Todo', position: 0 }),
    makeColumn({ id: 'c2', name: 'Doing', position: 1 }),
    makeColumn({ id: 'c3', name: 'Done', position: 2 }),
  ],
  selectedTaskId = null as string | null,
} = {}) {
  useBoardStore.setState({ boards: [], columns, tasks, activeBoardId: null })
  useUIStore.setState({ selectedTaskId })
  return render(<TaskDetailPanel />)
}

beforeEach(() => {
  localStorage.clear()
  useBoardStore.setState({ boards: [], columns: [], tasks: [], activeBoardId: null })
  useUIStore.setState({ selectedTaskId: null })
})

// ─── Visibility ───────────────────────────────────────────────────────────────

// Requirement: Panel slides in when a task is selected
describe('Panel slides in when a task is selected', () => {
  it('panel has translate-x-full when no task is selected (hidden)', () => {
    // Arrange

    // Act
    const { container } = setup({ selectedTaskId: null })
    const panel = container.querySelector('.fixed.right-0.w-96') as HTMLElement

    // Assert
    expect(panel.classList.contains('translate-x-full')).toBe(true)
  })

  it('panel has translate-x-0 when a task is selected (visible)', () => {
    // Arrange

    // Act
    const { container } = setup({ selectedTaskId: 'task-abcdef01' })
    const panel = container.querySelector('.fixed.right-0.w-96') as HTMLElement

    // Assert
    expect(panel.classList.contains('translate-x-0')).toBe(true)
  })

  it('shows task reference in panel header', () => {
    // Arrange

    // Act
    setup({ selectedTaskId: 'task-abcdef01' })

    // Assert — FB- prefix + first 8 chars of id in uppercase
    expect(screen.getByText(/FB-TASK-ABC/i)).toBeInTheDocument()
  })

  it('close button calls closePanel', async () => {
    // Arrange
    const user = userEvent.setup()
    setup({ selectedTaskId: 'task-abcdef01' })

    // Act
    await user.click(screen.getByRole('button', { name: /close panel/i }))

    // Assert
    expect(useUIStore.getState().selectedTaskId).toBeNull()
  })
})

// ─── Form fields ──────────────────────────────────────────────────────────────

// Requirement: Task title, status, and description are pre-filled from store
describe('Task title, status, and description are pre-filled from store', () => {
  it('title input is pre-filled with task title', () => {
    // Arrange

    // Act
    setup({ tasks: [makeTask({ title: 'My Task Title' })], selectedTaskId: 'task-abcdef01' })

    // Assert
    const input = screen.getByDisplayValue('My Task Title')
    expect(input).toBeInTheDocument()
  })

  it('status dropdown is pre-selected to current column name', () => {
    // Arrange

    // Act
    setup({
      tasks: [makeTask({ columnId: 'c2' })],
      columns: [
        makeColumn({ id: 'c1', name: 'Todo', position: 0 }),
        makeColumn({ id: 'c2', name: 'Doing', position: 1 }),
        makeColumn({ id: 'c3', name: 'Done', position: 2 }),
      ],
      selectedTaskId: 'task-abcdef01',
    })

    // Assert
    const select = screen.getByRole('combobox', { name: /status/i }) as HTMLSelectElement
    expect(select.value).toBe('Doing')
  })

  it('description textarea is pre-filled with task description', () => {
    // Arrange

    // Act
    setup({
      tasks: [makeTask({ description: 'Existing description' })],
      selectedTaskId: 'task-abcdef01',
    })

    // Assert
    expect(screen.getByDisplayValue('Existing description')).toBeInTheDocument()
  })
})

// ─── Reorder ─────────────────────────────────────────────────────────────────

// Requirement: User can reorder tasks within a column via Up/Down buttons
describe('User can reorder tasks within a column via Up/Down buttons', () => {
  it('Up button is disabled when task is at position 0', () => {
    // Arrange

    // Act
    setup({ tasks: [makeTask({ position: 0 })], selectedTaskId: 'task-abcdef01' })

    // Assert
    expect(screen.getByRole('button', { name: /move up/i })).toBeDisabled()
  })

  it('Down button is disabled when task is at the last position', () => {
    // Arrange — one task at position 0 (last position)

    // Act
    setup({ tasks: [makeTask({ position: 0 })], selectedTaskId: 'task-abcdef01' })

    // Assert
    expect(screen.getByRole('button', { name: /move down/i })).toBeDisabled()
  })

  it('Up button is enabled when task is not at position 0', () => {
    // Arrange — two tasks; select the one at position 1
    const tasks = [
      makeTask({ id: 'task-abcdef01', position: 1, columnId: 'c1' }),
      makeTask({ id: 'other-task-xx', position: 0, columnId: 'c1' }),
    ]

    // Act
    setup({ tasks, selectedTaskId: 'task-abcdef01' })

    // Assert
    expect(screen.getByRole('button', { name: /move up/i })).not.toBeDisabled()
  })

  it('clicking Up calls reorderTask with direction up', async () => {
    // Arrange
    const user = userEvent.setup()
    const tasks = [
      makeTask({ id: 'task-abcdef01', position: 1, columnId: 'c1' }),
      makeTask({ id: 'other-task-xx', position: 0, columnId: 'c1' }),
    ]
    setup({ tasks, selectedTaskId: 'task-abcdef01' })

    // Act
    await user.click(screen.getByRole('button', { name: /move up/i }))

    // Assert — task-abcdef01 now at position 0
    const updated = useBoardStore.getState().tasks.find((t) => t.id === 'task-abcdef01')
    expect(updated?.position).toBe(0)
  })

  it('clicking Down swaps position with the task below it', async () => {
    // Arrange
    const user = userEvent.setup()
    const tasks = [
      makeTask({ id: 'task-abcdef01', position: 0, columnId: 'c1' }),
      makeTask({ id: 'other-task-xx', position: 1, columnId: 'c1' }),
    ]
    setup({ tasks, selectedTaskId: 'task-abcdef01' })

    // Act
    await user.click(screen.getByRole('button', { name: /move down/i }))

    // Assert — task-abcdef01 now at position 1
    const updated = useBoardStore.getState().tasks.find((t) => t.id === 'task-abcdef01')
    expect(updated?.position).toBe(1)
  })
})

// ─── Save / Cancel / Delete ───────────────────────────────────────────────────

// Requirement: User can save, cancel, or delete a task from the panel
describe('User can save, cancel, or delete a task from the panel', () => {
  it('Save Changes with empty title shows inline error', async () => {
    // Arrange
    const user = userEvent.setup()
    setup({ selectedTaskId: 'task-abcdef01' })
    const input = screen.getByDisplayValue('Sample Task')
    await user.clear(input)

    // Act
    await user.click(screen.getByRole('button', { name: /save changes/i }))

    // Assert
    expect(screen.getByText(/title is required/i)).toBeInTheDocument()
  })

  it('Save Changes with empty title does not close the panel', async () => {
    // Arrange
    const user = userEvent.setup()
    setup({ selectedTaskId: 'task-abcdef01' })
    const input = screen.getByDisplayValue('Sample Task')
    await user.clear(input)

    // Act
    await user.click(screen.getByRole('button', { name: /save changes/i }))

    // Assert
    expect(useUIStore.getState().selectedTaskId).toBe('task-abcdef01')
  })

  it('Save Changes with valid title updates task title in store', async () => {
    // Arrange
    const user = userEvent.setup()
    setup({ selectedTaskId: 'task-abcdef01' })
    const input = screen.getByDisplayValue('Sample Task')
    await user.clear(input)
    await user.type(input, 'Updated Title')

    // Act
    await user.click(screen.getByRole('button', { name: /save changes/i }))

    // Assert
    const task = useBoardStore.getState().tasks.find((t) => t.id === 'task-abcdef01')
    expect(task?.title).toBe('Updated Title')
  })

  it('Save Changes closes the panel', async () => {
    // Arrange
    const user = userEvent.setup()
    setup({ selectedTaskId: 'task-abcdef01' })

    // Act
    await user.click(screen.getByRole('button', { name: /save changes/i }))

    // Assert
    expect(useUIStore.getState().selectedTaskId).toBeNull()
  })

  it('Save Changes with changed status moves the task to the new column', async () => {
    // Arrange
    const user = userEvent.setup()
    setup({ selectedTaskId: 'task-abcdef01' })
    const select = screen.getByRole('combobox', { name: /status/i })

    // Act
    await user.selectOptions(select, 'Doing')
    await user.click(screen.getByRole('button', { name: /save changes/i }))

    // Assert
    const task = useBoardStore.getState().tasks.find((t) => t.id === 'task-abcdef01')
    const doingCol = useBoardStore.getState().columns.find((c) => c.name === 'Doing')
    expect(task?.columnId).toBe(doingCol?.id)
  })

  it('Cancel closes the panel without updating the task', async () => {
    // Arrange
    const user = userEvent.setup()
    setup({ selectedTaskId: 'task-abcdef01' })
    const input = screen.getByDisplayValue('Sample Task')
    await user.clear(input)
    await user.type(input, 'Changed Title')

    // Act
    await user.click(screen.getByRole('button', { name: /^cancel$/i }))

    // Assert
    expect(useUIStore.getState().selectedTaskId).toBeNull()
    const task = useBoardStore.getState().tasks.find((t) => t.id === 'task-abcdef01')
    expect(task?.title).toBe('Sample Task')
  })

  it('Delete Task removes the task from the store', async () => {
    // Arrange
    const user = userEvent.setup()
    setup({ selectedTaskId: 'task-abcdef01' })

    // Act
    await user.click(screen.getByRole('button', { name: /delete task/i }))

    // Assert
    expect(useBoardStore.getState().tasks.find((t) => t.id === 'task-abcdef01')).toBeUndefined()
  })

  it('Delete Task closes the panel', async () => {
    // Arrange
    const user = userEvent.setup()
    setup({ selectedTaskId: 'task-abcdef01' })

    // Act
    await user.click(screen.getByRole('button', { name: /delete task/i }))

    // Assert
    expect(useUIStore.getState().selectedTaskId).toBeNull()
  })
})

// ─── Backdrop ─────────────────────────────────────────────────────────────────

// Requirement: Clicking the backdrop closes the panel
describe('Clicking the backdrop closes the panel', () => {
  it('backdrop div is rendered when panel is open', () => {
    // Arrange

    // Act
    const { container } = setup({ selectedTaskId: 'task-abcdef01' })

    // Assert — there is a fixed inset-0 backdrop behind the panel
    const backdrop = container.querySelector('.fixed.inset-0.z-30') as HTMLElement
    expect(backdrop).toBeInTheDocument()
  })

  it('clicking the backdrop closes the panel', async () => {
    // Arrange
    const user = userEvent.setup()
    const { container } = setup({ selectedTaskId: 'task-abcdef01' })
    const backdrop = container.querySelector('.fixed.inset-0.z-30') as HTMLElement

    // Act
    await user.click(backdrop)

    // Assert
    expect(useUIStore.getState().selectedTaskId).toBeNull()
  })
})
