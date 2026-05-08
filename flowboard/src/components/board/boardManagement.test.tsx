// Requirement: User can rename an existing board
// Scenario: BoardHeader inline rename flow (Task 5.3)

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useBoardStore } from '../../store/useBoardStore'
import BoardHeader from './BoardHeader'
import type { Board } from '../../types'

function makeBoard(overrides: Partial<Board> = {}): Board {
  return {
    id: 'b1',
    name: 'My Sprint Board',
    color: 'blue',
    createdAt: new Date().toISOString(),
    ...overrides,
  }
}

beforeEach(() => {
  localStorage.clear()
  useBoardStore.setState({ boards: [], columns: [], tasks: [], activeBoardId: null })
})

// ─── Task 5.3 — BoardHeader inline rename ─────────────────────────────────────

// Requirement: User can rename an existing board
describe('User can rename an existing board', () => {
  it('pencil/edit icon button is rendered in the board header', () => {
    // Arrange
    const board = makeBoard()

    // Act
    render(<BoardHeader board={board} />)

    // Assert — edit/pencil button present (aria-label or title "Edit board name" / "Rename")
    expect(
      screen.getByRole('button', { name: /edit|rename|pencil/i })
    ).toBeInTheDocument()
  })

  it('clicking the edit icon shows an inline input pre-filled with the current board name', async () => {
    // Arrange
    const board = makeBoard({ name: 'My Sprint Board' })
    const user = userEvent.setup()
    render(<BoardHeader board={board} />)

    // Act
    await user.click(screen.getByRole('button', { name: /edit|rename|pencil/i }))

    // Assert
    const input = screen.getByRole('textbox')
    expect(input).toBeInTheDocument()
    expect((input as HTMLInputElement).value).toBe('My Sprint Board')
  })

  it('clicking the edit icon hides the static heading and shows the input', async () => {
    // Arrange
    const board = makeBoard({ name: 'My Sprint Board' })
    const user = userEvent.setup()
    render(<BoardHeader board={board} />)

    // Act
    await user.click(screen.getByRole('button', { name: /edit|rename|pencil/i }))

    // Assert — heading gone, input visible
    expect(screen.queryByRole('heading', { name: /My Sprint Board/i })).not.toBeInTheDocument()
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('pressing Enter with a valid name calls renameBoard and closes the input', async () => {
    // Arrange
    const board = makeBoard({ name: 'My Sprint Board', id: 'b1' })
    useBoardStore.setState({
      boards: [board],
      columns: [],
      tasks: [],
      activeBoardId: 'b1',
    })
    const user = userEvent.setup()
    render(<BoardHeader board={board} />)
    await user.click(screen.getByRole('button', { name: /edit|rename|pencil/i }))
    const input = screen.getByRole('textbox')

    // Act
    await user.clear(input)
    await user.type(input, 'Renamed Sprint')
    await user.keyboard('{Enter}')

    // Assert — input closed, new name in store
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
    expect(useBoardStore.getState().boards.find(b => b.id === 'b1')?.name).toBe('Renamed Sprint')
  })

  it('pressing Escape cancels rename without saving', async () => {
    // Arrange
    const board = makeBoard({ name: 'My Sprint Board', id: 'b1' })
    useBoardStore.setState({
      boards: [board],
      columns: [],
      tasks: [],
      activeBoardId: 'b1',
    })
    const user = userEvent.setup()
    render(<BoardHeader board={board} />)
    await user.click(screen.getByRole('button', { name: /edit|rename|pencil/i }))
    const input = screen.getByRole('textbox')

    // Act
    await user.clear(input)
    await user.type(input, 'Should Not Save')
    await user.keyboard('{Escape}')

    // Assert — input closed, name unchanged in store
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
    expect(useBoardStore.getState().boards.find(b => b.id === 'b1')?.name).toBe('My Sprint Board')
  })

  it('pressing Enter with empty name shows "Board name is required" error', async () => {
    // Arrange
    const board = makeBoard({ name: 'My Sprint Board', id: 'b1' })
    useBoardStore.setState({
      boards: [board],
      columns: [],
      tasks: [],
      activeBoardId: 'b1',
    })
    const user = userEvent.setup()
    render(<BoardHeader board={board} />)
    await user.click(screen.getByRole('button', { name: /edit|rename|pencil/i }))
    const input = screen.getByRole('textbox')

    // Act
    await user.clear(input)
    await user.keyboard('{Enter}')

    // Assert — error message shown, input still visible, name unchanged
    expect(screen.getByText(/board name is required/i)).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toBeInTheDocument()
    expect(useBoardStore.getState().boards.find(b => b.id === 'b1')?.name).toBe('My Sprint Board')
  })

  it('blurring with a valid name saves and closes the input', async () => {
    // Arrange
    const board = makeBoard({ name: 'My Sprint Board', id: 'b1' })
    useBoardStore.setState({ boards: [board], columns: [], tasks: [], activeBoardId: 'b1' })
    const user = userEvent.setup()
    render(<BoardHeader board={board} />)
    await user.click(screen.getByRole('button', { name: /edit|rename|pencil/i }))
    const input = screen.getByRole('textbox')

    // Act
    await user.clear(input)
    await user.type(input, 'Blurred Name')
    await user.tab() // triggers blur

    // Assert
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
    expect(useBoardStore.getState().boards.find(b => b.id === 'b1')?.name).toBe('Blurred Name')
  })
})
