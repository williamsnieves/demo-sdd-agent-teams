// Requirement: User can create a board with a name, description, and color
// Scenario: See CreateBoardModal spec tasks 7.1–7.9

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useBoardStore } from '../../store/useBoardStore'
import CreateBoardModal from './CreateBoardModal'

beforeEach(() => {
  localStorage.clear()
  useBoardStore.setState({ boards: [], columns: [], tasks: [], activeBoardId: null })
})

// ─── Structure ────────────────────────────────────────────────────────────────

describe('User can create a board', () => {
  it('modal renders as a dialog overlay', () => {
    // Arrange
    const onClose = vi.fn()

    // Act
    render(<CreateBoardModal onClose={onClose} />)

    // Assert
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('modal card contains "Create Board" heading', () => {
    // Arrange
    const onClose = vi.fn()

    // Act
    render(<CreateBoardModal onClose={onClose} />)

    // Assert
    expect(screen.getByRole('heading', { name: /create board/i })).toBeInTheDocument()
  })

  it('Board Name input is present with correct placeholder', () => {
    // Arrange
    const onClose = vi.fn()

    // Act
    render(<CreateBoardModal onClose={onClose} />)

    // Assert
    expect(screen.getByPlaceholderText('e.g. Q4 Marketing Sprint')).toBeInTheDocument()
  })

  it('Description textarea is present with correct placeholder', () => {
    // Arrange
    const onClose = vi.fn()

    // Act
    render(<CreateBoardModal onClose={onClose} />)

    // Assert
    expect(screen.getByPlaceholderText('What is this board about?')).toBeInTheDocument()
  })

  it('renders exactly 5 color swatches for Board Style', () => {
    // Arrange
    const onClose = vi.fn()

    // Act
    render(<CreateBoardModal onClose={onClose} />)

    // Assert
    expect(screen.getAllByRole('radio')).toHaveLength(5)
  })

  it('blue color swatch is selected by default (aria-checked true)', () => {
    // Arrange
    const onClose = vi.fn()

    // Act
    render(<CreateBoardModal onClose={onClose} />)

    // Assert
    expect(screen.getByRole('radio', { name: 'blue' })).toHaveAttribute('aria-checked', 'true')
  })

  it('clicking a swatch marks it as selected', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(<CreateBoardModal onClose={onClose} />)

    // Act
    await user.click(screen.getByRole('radio', { name: 'green' }))

    // Assert
    expect(screen.getByRole('radio', { name: 'green' })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('radio', { name: 'blue' })).toHaveAttribute('aria-checked', 'false')
  })

  it('renders "Create Board" submit button', () => {
    // Arrange
    const onClose = vi.fn()

    // Act
    render(<CreateBoardModal onClose={onClose} />)

    // Assert
    expect(screen.getByRole('button', { name: /create board/i })).toBeInTheDocument()
  })

  it('renders "Cancel" button', () => {
    // Arrange
    const onClose = vi.fn()

    // Act
    render(<CreateBoardModal onClose={onClose} />)

    // Assert
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument()
  })
})

// ─── Validation ───────────────────────────────────────────────────────────────

// Requirement: Board name is required — show inline error when submitted blank
describe('Board name is required', () => {
  it('submitting with empty name shows inline error', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(<CreateBoardModal onClose={onClose} />)

    // Act
    await user.click(screen.getByRole('button', { name: /create board/i }))

    // Assert
    expect(screen.getByText(/board name is required/i)).toBeInTheDocument()
  })

  it('submitting with empty name does not create a board', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(<CreateBoardModal onClose={onClose} />)

    // Act
    await user.click(screen.getByRole('button', { name: /create board/i }))

    // Assert
    expect(useBoardStore.getState().boards).toHaveLength(0)
  })

  it('submitting with empty name does not close the modal', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(<CreateBoardModal onClose={onClose} />)

    // Act
    await user.click(screen.getByRole('button', { name: /create board/i }))

    // Assert
    expect(onClose).not.toHaveBeenCalled()
  })
})

// ─── Submission ───────────────────────────────────────────────────────────────

// Requirement: Valid board creation creates board and closes modal
describe('Valid board creation', () => {
  it('submitting with valid name creates exactly one board', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(<CreateBoardModal onClose={onClose} />)

    // Act
    await user.type(screen.getByPlaceholderText('e.g. Q4 Marketing Sprint'), 'My Project')
    await user.click(screen.getByRole('button', { name: /create board/i }))

    // Assert
    expect(useBoardStore.getState().boards).toHaveLength(1)
  })

  it('created board has the entered name', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(<CreateBoardModal onClose={onClose} />)

    // Act
    await user.type(screen.getByPlaceholderText('e.g. Q4 Marketing Sprint'), 'Sprint Q4')
    await user.click(screen.getByRole('button', { name: /create board/i }))

    // Assert
    expect(useBoardStore.getState().boards[0].name).toBe('Sprint Q4')
  })

  it('submitting closes the modal (calls onClose once)', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(<CreateBoardModal onClose={onClose} />)

    // Act
    await user.type(screen.getByPlaceholderText('e.g. Q4 Marketing Sprint'), 'Alpha')
    await user.click(screen.getByRole('button', { name: /create board/i }))

    // Assert
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('new board activeBoardId is set to the created board', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(<CreateBoardModal onClose={onClose} />)

    // Act
    await user.type(screen.getByPlaceholderText('e.g. Q4 Marketing Sprint'), 'Active')
    await user.click(screen.getByRole('button', { name: /create board/i }))

    // Assert
    const state = useBoardStore.getState()
    expect(state.activeBoardId).toBe(state.boards[0].id)
  })

  it('new board has exactly 3 columns (Todo, Doing, Done)', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(<CreateBoardModal onClose={onClose} />)

    // Act
    await user.type(screen.getByPlaceholderText('e.g. Q4 Marketing Sprint'), 'Three Cols')
    await user.click(screen.getByRole('button', { name: /create board/i }))

    // Assert
    const state = useBoardStore.getState()
    const cols = state.columns.filter((c) => c.boardId === state.boards[0].id)
    expect(cols).toHaveLength(3)
    expect(cols.map((c) => c.name).sort()).toEqual(['Doing', 'Done', 'Todo'])
  })
})

// ─── Dismissal ────────────────────────────────────────────────────────────────

// Requirement: Modal can be closed without creating a board
describe('Modal can be dismissed without creating a board', () => {
  it('Cancel click calls onClose', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(<CreateBoardModal onClose={onClose} />)

    // Act
    await user.click(screen.getByRole('button', { name: /cancel/i }))

    // Assert
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('Cancel click does not create a board', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(<CreateBoardModal onClose={onClose} />)
    await user.type(screen.getByPlaceholderText('e.g. Q4 Marketing Sprint'), 'Draft')

    // Act
    await user.click(screen.getByRole('button', { name: /cancel/i }))

    // Assert
    expect(useBoardStore.getState().boards).toHaveLength(0)
  })

  it('pressing Escape key calls onClose', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(<CreateBoardModal onClose={onClose} />)

    // Act
    await user.keyboard('{Escape}')

    // Assert
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('pressing Escape does not create a board', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(<CreateBoardModal onClose={onClose} />)
    await user.type(screen.getByPlaceholderText('e.g. Q4 Marketing Sprint'), 'Temp')

    // Act
    await user.keyboard('{Escape}')

    // Assert
    expect(useBoardStore.getState().boards).toHaveLength(0)
  })
})
