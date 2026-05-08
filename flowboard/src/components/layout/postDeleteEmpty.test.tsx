// Requirement: Empty-home state shown after last board is deleted
// Scenario: Post-delete empty state — activeBoardId null, EmptyHomeState renders (Task 5.5)

import { act } from '@testing-library/react'
import { render, screen } from '@testing-library/react'
import { useBoardStore } from '../../store/useBoardStore'
import MainContent from './MainContent'

beforeEach(() => {
  localStorage.clear()
  useBoardStore.setState({ boards: [], columns: [], tasks: [], activeBoardId: null })
})

// ─── Task 5.5 — Post-delete empty state ───────────────────────────────────────

// Requirement: Empty-home state shown after last board is deleted
describe('Empty-home state shown after last board is deleted', () => {
  it('after deleting the last board activeBoardId becomes null', () => {
    // Arrange
    act(() => {
      useBoardStore.getState().createBoard('Only Board', undefined, 'blue')
    })
    const boardId = useBoardStore.getState().boards[0].id
    expect(useBoardStore.getState().activeBoardId).toBe(boardId) // sanity

    // Act
    act(() => {
      useBoardStore.getState().deleteBoard(boardId)
    })

    // Assert
    expect(useBoardStore.getState().activeBoardId).toBeNull()
  })

  it('MainContent renders EmptyHomeState ("No boards yet") when activeBoardId is null after deletion', () => {
    // Arrange
    act(() => {
      useBoardStore.getState().createBoard('Temp Board', undefined, 'blue')
    })
    const boardId = useBoardStore.getState().boards[0].id
    act(() => {
      useBoardStore.getState().deleteBoard(boardId)
    })
    // Confirm precondition
    expect(useBoardStore.getState().activeBoardId).toBeNull()
    expect(useBoardStore.getState().boards).toHaveLength(0)

    // Act
    render(<MainContent />)

    // Assert
    expect(screen.getByText(/no boards yet/i)).toBeInTheDocument()
  })

  it('MainContent does not render BoardView after last board deleted', () => {
    // Arrange
    act(() => {
      useBoardStore.getState().createBoard('Gone Board', undefined, 'blue')
    })
    const boardId = useBoardStore.getState().boards[0].id
    act(() => {
      useBoardStore.getState().deleteBoard(boardId)
    })

    // Act
    render(<MainContent />)

    // Assert — no column names from board view
    expect(screen.queryByText('Todo')).not.toBeInTheDocument()
    expect(screen.queryByText('Doing')).not.toBeInTheDocument()
    expect(screen.queryByText('Done')).not.toBeInTheDocument()
  })

  it('EmptyHomeState "Create Board" button is visible after last board deleted', () => {
    // Arrange
    act(() => {
      useBoardStore.getState().createBoard('Last Board', undefined, 'blue')
    })
    const boardId = useBoardStore.getState().boards[0].id
    act(() => {
      useBoardStore.getState().deleteBoard(boardId)
    })

    // Act
    render(<MainContent />)

    // Assert
    expect(screen.getByRole('button', { name: /create board/i })).toBeInTheDocument()
  })
})
