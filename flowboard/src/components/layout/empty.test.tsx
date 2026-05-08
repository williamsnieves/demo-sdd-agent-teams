// Requirement: App shows empty state when no boards exist; shows board view when a board is active
// Scenario: EmptyHomeState display and CTA; MainContent routing

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useBoardStore } from '../../store/useBoardStore'
import EmptyHomeState from './EmptyHomeState'
import MainContent from './MainContent'

beforeEach(() => {
  localStorage.clear()
  useBoardStore.setState({ boards: [], columns: [], tasks: [], activeBoardId: null })
})

// ─── EmptyHomeState ───────────────────────────────────────────────────────────

// Requirement: Empty home state prompts user to create their first board
describe('Empty home state prompts user to create their first board', () => {
  it('renders "No boards yet" heading', () => {
    // Arrange

    // Act
    render(<EmptyHomeState />)

    // Assert
    expect(screen.getByText(/no boards yet/i)).toBeInTheDocument()
  })

  it('renders subtitle text', () => {
    // Arrange

    // Act
    render(<EmptyHomeState />)

    // Assert
    expect(screen.getByText(/create your first board/i)).toBeInTheDocument()
  })

  it('renders a "Create Board" CTA button', () => {
    // Arrange

    // Act
    render(<EmptyHomeState />)

    // Assert
    expect(screen.getByRole('button', { name: /create board/i })).toBeInTheDocument()
  })

  it('clicking "Create Board" opens the modal', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<EmptyHomeState />)

    // Act
    await user.click(screen.getByRole('button', { name: /create board/i }))

    // Assert — modal heading appears
    expect(screen.getByRole('heading', { name: /create board/i })).toBeInTheDocument()
  })
})

// ─── MainContent wiring ───────────────────────────────────────────────────────

// Requirement: MainContent shows empty state or board view depending on store state
describe('MainContent shows empty state or board view depending on store state', () => {
  it('shows EmptyHomeState when boards array is empty', () => {
    // Arrange — no boards (set in beforeEach)

    // Act
    render(<MainContent />)

    // Assert
    expect(screen.getByText(/no boards yet/i)).toBeInTheDocument()
  })

  it('does not show BoardView when no activeBoardId', () => {
    // Arrange
    useBoardStore.setState({
      boards: [{ id: 'b1', name: 'Alpha', color: 'blue', createdAt: '' }],
      columns: [{ id: 'c1', boardId: 'b1', name: 'Todo', position: 0 }],
      tasks: [],
      activeBoardId: null,
    })

    // Act
    render(<MainContent />)

    // Assert — empty state should still show since activeBoardId is null
    expect(screen.getByText(/no boards yet/i)).toBeInTheDocument()
  })

  it('shows BoardView (column names) when activeBoardId is set', () => {
    // Arrange
    useBoardStore.setState({
      boards: [{ id: 'b1', name: 'My Sprint', color: 'blue', createdAt: '' }],
      columns: [
        { id: 'c1', boardId: 'b1', name: 'Todo', position: 0 },
        { id: 'c2', boardId: 'b1', name: 'Doing', position: 1 },
        { id: 'c3', boardId: 'b1', name: 'Done', position: 2 },
      ],
      tasks: [],
      activeBoardId: 'b1',
    })

    // Act
    render(<MainContent />)

    // Assert
    expect(screen.getByText('Todo')).toBeInTheDocument()
    expect(screen.getByText('Doing')).toBeInTheDocument()
    expect(screen.getByText('Done')).toBeInTheDocument()
  })

  it('does not show EmptyHomeState when activeBoardId is set', () => {
    // Arrange
    useBoardStore.setState({
      boards: [{ id: 'b1', name: 'Board', color: 'blue', createdAt: '' }],
      columns: [{ id: 'c1', boardId: 'b1', name: 'Todo', position: 0 }],
      tasks: [],
      activeBoardId: 'b1',
    })

    // Act
    render(<MainContent />)

    // Assert
    expect(screen.queryByText(/no boards yet/i)).not.toBeInTheDocument()
  })
})
