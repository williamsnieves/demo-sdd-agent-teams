// Requirement: User can view a list of existing boards
// Scenario: Board list with existing boards / Active board indicated in sidebar

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useBoardStore } from '../../store/useBoardStore'
import BoardNavList from './BoardNavList'
import BoardNavItem from './BoardNavItem'
import Sidebar from '../layout/Sidebar'
import type { Board } from '../../types'

// ─── Helpers ──────────────────────────────────────────────────────────────────

function makeBoard(overrides: Partial<Board> = {}): Board {
  return {
    id: 'b1',
    name: 'Test Board',
    color: 'blue',
    createdAt: new Date().toISOString(),
    ...overrides,
  }
}

beforeEach(() => {
  localStorage.clear()
  useBoardStore.setState({
    boards: [],
    columns: [],
    tasks: [],
    activeBoardId: null,
  })
})

// ─── BoardNavList ─────────────────────────────────────────────────────────────

// Requirement: User can view a list of existing boards
// Scenario: Board list empty state / Board list with existing boards
describe('User can view a list of existing boards', () => {
  it('Board list empty state — renders no items when store has no boards', () => {
    // Arrange — store has no boards (set in beforeEach)

    // Act
    render(<BoardNavList />)

    // Assert
    expect(screen.queryAllByRole('listitem')).toHaveLength(0)
  })

  it('Board list with existing boards — renders one nav item per board', () => {
    // Arrange
    useBoardStore.setState({
      boards: [
        makeBoard({ id: 'b1', name: 'Alpha' }),
        makeBoard({ id: 'b2', name: 'Beta' }),
        makeBoard({ id: 'b3', name: 'Gamma' }),
      ],
    })

    // Act
    render(<BoardNavList />)

    // Assert
    expect(screen.queryAllByRole('listitem')).toHaveLength(3)
  })

  it('each board item displays the board name as text', () => {
    // Arrange
    useBoardStore.setState({
      boards: [makeBoard({ id: 'b1', name: 'Sprint Planning' })],
    })

    // Act
    render(<BoardNavList />)

    // Assert
    expect(screen.getByText('Sprint Planning')).toBeInTheDocument()
  })

  it('displays all board names when multiple boards are in the store', () => {
    // Arrange
    useBoardStore.setState({
      boards: [
        makeBoard({ id: 'b1', name: 'Design' }),
        makeBoard({ id: 'b2', name: 'Engineering' }),
      ],
    })

    // Act
    render(<BoardNavList />)

    // Assert
    expect(screen.getByText('Design')).toBeInTheDocument()
    expect(screen.getByText('Engineering')).toBeInTheDocument()
  })
})

// ─── BoardNavItem ─────────────────────────────────────────────────────────────

// Requirement: User can open a selected board
// Scenario: Opening a board from the list / Active board indicated in sidebar
describe('User can open a selected board', () => {
  it('Opening a board from the list — clicking calls setActiveBoard with the board id', async () => {
    // Arrange
    const board = makeBoard({ id: 'b42', name: 'Click Me' })
    useBoardStore.setState({ boards: [board] })
    const user = userEvent.setup()

    // Act
    render(<BoardNavItem board={board} />)
    await user.click(screen.getByRole('button', { name: /Click Me/i }))

    // Assert
    expect(useBoardStore.getState().activeBoardId).toBe('b42')
  })

  it('Active board indicated in sidebar — active board has bg-blue-50 class', () => {
    // Arrange
    const board = makeBoard({ id: 'b1', name: 'Active Board' })
    useBoardStore.setState({ boards: [board], activeBoardId: 'b1' })

    // Act
    render(<BoardNavItem board={board} />)
    const button = screen.getByRole('button', { name: /Active Board/i })

    // Assert
    expect(button.classList.contains('bg-blue-50')).toBe(true)
  })

  it('Active board indicated in sidebar — inactive board does not have bg-blue-50', () => {
    // Arrange
    const board = makeBoard({ id: 'b1', name: 'Inactive Board' })
    useBoardStore.setState({ boards: [board], activeBoardId: 'other-id' })

    // Act
    render(<BoardNavItem board={board} />)
    const button = screen.getByRole('button', { name: /Inactive Board/i })

    // Assert
    expect(button.classList.contains('bg-blue-50')).toBe(false)
  })

  it('active board also has text-blue-600 and font-medium classes', () => {
    // Arrange
    const board = makeBoard({ id: 'b1', name: 'Active' })
    useBoardStore.setState({ boards: [board], activeBoardId: 'b1' })

    // Act
    render(<BoardNavItem board={board} />)
    const button = screen.getByRole('button', { name: /Active/i })

    // Assert
    expect(button.classList.contains('text-blue-600')).toBe(true)
    expect(button.classList.contains('font-medium')).toBe(true)
  })

  it('displays the board name inside the nav button', () => {
    // Arrange
    const board = makeBoard({ id: 'b1', name: 'My Project' })

    // Act
    render(<BoardNavItem board={board} />)

    // Assert
    expect(screen.getByRole('button', { name: /My Project/i })).toBeInTheDocument()
  })
})

// ─── Sidebar — structure and interactive elements ─────────────────────────────

// Requirement: User can view a list of existing boards
// Scenario: Board list with existing boards — sidebar contains Projects label and Create Board button
describe('Sidebar', () => {
  it('contains the "Projects" section label', () => {
    // Arrange

    // Act
    render(<Sidebar />)

    // Assert
    expect(screen.getByText('Projects')).toBeInTheDocument()
  })

  it('renders a "+ Create Board" button', () => {
    // Arrange

    // Act
    render(<Sidebar />)

    // Assert
    expect(screen.getByRole('button', { name: /\+ Create Board/i })).toBeInTheDocument()
  })

  it('clicking "+ Create Board" does not throw an error', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<Sidebar />)
    const btn = screen.getByRole('button', { name: /\+ Create Board/i })

    // Act
    const clickResult = user.click(btn)

    // Assert — no error thrown
    await expect(clickResult).resolves.not.toThrow()
  })

  it('renders board names from the store in the sidebar', () => {
    // Arrange
    useBoardStore.setState({
      boards: [makeBoard({ id: 'b1', name: 'Sidebar Board' })],
    })

    // Act
    render(<Sidebar />)

    // Assert
    expect(screen.getByText('Sidebar Board')).toBeInTheDocument()
  })
})
