// Requirement: User can filter tasks by priority (task 6.5 — BoardHeader wiring)
// Requirement: User can sort tasks within columns by sort mode (task 6.6 — BoardHeader wiring)

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useBoardStore } from '../../store/useBoardStore'
import { useUIStore } from '../../store/useUIStore'
import BoardHeader from './BoardHeader'
import type { Board } from '../../types'

// ─── Fixture ──────────────────────────────────────────────────────────────────

function makeBoard(overrides: Partial<Board> = {}): Board {
  return { id: 'b1', name: 'Sprint Board', color: 'blue', createdAt: new Date().toISOString(), ...overrides }
}

beforeEach(() => {
  localStorage.clear()
  useBoardStore.setState({ boards: [], columns: [], tasks: [], activeBoardId: null })
  useUIStore.setState({
    selectedTaskId:   null,
    filterPriorities: new Set(),
    filterText:       '',
    sortMode:         'position',
    viewMode:         'kanban',
  })
})

// ─── Requirement: User can filter tasks by priority ───────────────────────────

describe('User can filter tasks by priority', () => {
  it('filter panel opens on click', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<BoardHeader board={makeBoard()} />)

    // Act
    await user.click(screen.getByRole('button', { name: /^filter$/i }))

    // Assert — FilterPanel is now visible (its textbox appears)
    expect(screen.getByRole('textbox', { name: '' })).toBeInTheDocument()
  })

  it('filter active indicator shown on button', () => {
    // Arrange — seed a non-empty filterPriorities so isFilterActive = true
    useUIStore.setState({ filterPriorities: new Set(['high']) })

    // Act
    render(<BoardHeader board={makeBoard()} />)

    // Assert — Filter button carries the ring-2 active class
    const filterBtn = screen.getByRole('button', { name: /^filter$/i })
    expect(filterBtn.className).toContain('ring-2')
  })
})

// ─── Requirement: User can sort tasks within columns by sort mode ──────────────

describe('User can sort tasks within columns by sort mode', () => {
  it('sort menu opens on click', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<BoardHeader board={makeBoard()} />)

    // Act
    await user.click(screen.getByRole('button', { name: /^sort$/i }))

    // Assert — SortMenu is now visible (its option buttons appear)
    expect(screen.getByRole('button', { name: /position/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /priority/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /due date/i })).toBeInTheDocument()
  })

  it('sort active indicator shown on button', () => {
    // Arrange — seed a non-default sortMode so isSortActive = true
    useUIStore.setState({ sortMode: 'priority' })

    // Act
    render(<BoardHeader board={makeBoard()} />)

    // Assert — Sort button carries the ring-2 active class
    const sortBtn = screen.getByRole('button', { name: /^sort$/i })
    expect(sortBtn.className).toContain('ring-2')
  })
})
