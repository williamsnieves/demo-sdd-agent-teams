// Requirement: User can delete a board with confirmation
// Scenario: DeleteBoardModal cancel and confirm behaviours (Task 5.4)

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useBoardStore } from '../../store/useBoardStore'
import DeleteBoardModal from './DeleteBoardModal'

beforeEach(() => {
  localStorage.clear()
  useBoardStore.setState({ boards: [], columns: [], tasks: [], activeBoardId: null })
})

// ─── Task 5.4 — DeleteBoardModal ─────────────────────────────────────────────

// Requirement: User can delete a board with confirmation
describe('User can delete a board with confirmation', () => {
  it('modal renders as a dialog overlay', () => {
    // Arrange
    const onClose = vi.fn()

    // Act
    render(<DeleteBoardModal boardId="b1" boardName="My Board" onClose={onClose} />)

    // Assert
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('modal displays the board name', () => {
    // Arrange
    const onClose = vi.fn()

    // Act
    render(<DeleteBoardModal boardId="b1" boardName="Design Sprint" onClose={onClose} />)

    // Assert
    expect(screen.getByText(/Design Sprint/)).toBeInTheDocument()
  })

  it('modal displays a warning about permanent deletion', () => {
    // Arrange
    const onClose = vi.fn()

    // Act
    render(<DeleteBoardModal boardId="b1" boardName="My Board" onClose={onClose} />)

    // Assert
    expect(
      screen.getByText(/permanently delete|cannot be undone/i)
    ).toBeInTheDocument()
  })

  it('renders a "Delete Board" confirm button', () => {
    // Arrange
    const onClose = vi.fn()

    // Act
    render(<DeleteBoardModal boardId="b1" boardName="My Board" onClose={onClose} />)

    // Assert
    expect(screen.getByRole('button', { name: /delete board/i })).toBeInTheDocument()
  })

  it('renders a "Cancel" button', () => {
    // Arrange
    const onClose = vi.fn()

    // Act
    render(<DeleteBoardModal boardId="b1" boardName="My Board" onClose={onClose} />)

    // Assert
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument()
  })

  it('Cancel button closes modal without calling deleteBoard', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    useBoardStore.setState({
      boards: [{ id: 'b1', name: 'My Board', color: 'blue', createdAt: '' }],
      columns: [{ id: 'c1', boardId: 'b1', name: 'Todo', position: 0 }],
      tasks: [],
      activeBoardId: 'b1',
    })
    render(<DeleteBoardModal boardId="b1" boardName="My Board" onClose={onClose} />)

    // Act
    await user.click(screen.getByRole('button', { name: /cancel/i }))

    // Assert — modal closed via onClose, board still exists in store
    expect(onClose).toHaveBeenCalledTimes(1)
    expect(useBoardStore.getState().boards.find(b => b.id === 'b1')).toBeDefined()
  })

  it('"Delete Board" button calls deleteBoard with the correct boardId', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    useBoardStore.setState({
      boards: [{ id: 'b1', name: 'My Board', color: 'blue', createdAt: '' }],
      columns: [{ id: 'c1', boardId: 'b1', name: 'Todo', position: 0 }],
      tasks: [],
      activeBoardId: 'b1',
    })
    render(<DeleteBoardModal boardId="b1" boardName="My Board" onClose={onClose} />)

    // Act
    await user.click(screen.getByRole('button', { name: /delete board/i }))

    // Assert — board removed from store, modal closed
    expect(useBoardStore.getState().boards.find(b => b.id === 'b1')).toBeUndefined()
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('"Delete Board" removes all columns belonging to the board', async () => {
    // Arrange
    const onClose = vi.fn()
    const user = userEvent.setup()
    useBoardStore.setState({
      boards: [{ id: 'b1', name: 'My Board', color: 'blue', createdAt: '' }],
      columns: [
        { id: 'c1', boardId: 'b1', name: 'Todo', position: 0 },
        { id: 'c2', boardId: 'b1', name: 'Doing', position: 1 },
        { id: 'c3', boardId: 'b1', name: 'Done', position: 2 },
      ],
      tasks: [],
      activeBoardId: 'b1',
    })
    render(<DeleteBoardModal boardId="b1" boardName="My Board" onClose={onClose} />)

    // Act
    await user.click(screen.getByRole('button', { name: /delete board/i }))

    // Assert
    expect(useBoardStore.getState().columns.filter(c => c.boardId === 'b1')).toHaveLength(0)
  })
})
