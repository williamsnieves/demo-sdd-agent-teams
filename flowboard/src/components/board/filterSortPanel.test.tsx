// Requirement: FilterPanel renders priority checkboxes and text input (task 6.5)
// Requirement: SortMenu renders sort options (task 6.6)

import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useUIStore } from '../../store/useUIStore'
import FilterPanel from './FilterPanel'
import SortMenu from './SortMenu'

// ─── Reset real store between tests (no mocks — AGENTS.md §"Never mock the store") ──

beforeEach(() => {
  useUIStore.setState({
    selectedTaskId:   null,
    filterPriorities: new Set(),
    filterText:       '',
    sortMode:         'position',
    viewMode:         'kanban',
  })
})

// ─── Requirement: FilterPanel renders priority checkboxes and text input ──────

describe('FilterPanel renders priority checkboxes and text input', () => {
  it('renders priority checkboxes and text search input', () => {
    // Arrange
    // (useUIStore reset by beforeEach)

    // Act
    render(<FilterPanel onClose={() => {}} />)

    // Assert — one checkbox per priority level
    expect(screen.getByRole('checkbox', { name: /high/i })).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: /medium/i })).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: /low/i })).toBeInTheDocument()
    // And a text input for title search
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('checking a priority calls setFilterPriorities', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<FilterPanel onClose={() => {}} />)

    // Act
    await user.click(screen.getByRole('checkbox', { name: /high/i }))

    // Assert — real store state updated
    expect(useUIStore.getState().filterPriorities.has('high')).toBe(true)
  })

  it('typing in text input calls setFilterText', () => {
    // Arrange
    render(<FilterPanel onClose={() => {}} />)
    const input = screen.getByRole('textbox')

    // Act — single change event delivers full value without controlled-input reset
    fireEvent.change(input, { target: { value: 'design' } })

    // Assert — real store state updated
    expect(useUIStore.getState().filterText).toBe('design')
  })

  it('Clear filters button calls clearFilters', async () => {
    // Arrange — seed non-empty filter state to make clearing meaningful
    useUIStore.setState({ filterPriorities: new Set(['high']), filterText: 'something' })
    const user = userEvent.setup()
    render(<FilterPanel onClose={() => {}} />)

    // Act
    await user.click(screen.getByRole('button', { name: /clear/i }))

    // Assert — real store state reset to defaults
    expect(useUIStore.getState().filterPriorities.size).toBe(0)
    expect(useUIStore.getState().filterText).toBe('')
  })
})

// ─── Requirement: SortMenu renders sort options ────────────────────────────────

describe('SortMenu renders sort options', () => {
  it('renders three sort options', () => {
    // Arrange
    // (useUIStore reset by beforeEach — sortMode: 'position')

    // Act
    render(<SortMenu onClose={() => {}} />)

    // Assert
    expect(screen.getByRole('button', { name: /position/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /priority/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /due date/i })).toBeInTheDocument()
  })

  it('clicking Position option calls setSortMode with position', async () => {
    // Arrange — start from a non-position mode so the click has observable effect
    useUIStore.setState({ sortMode: 'priority' })
    const user = userEvent.setup()
    render(<SortMenu onClose={() => {}} />)

    // Act
    await user.click(screen.getByRole('button', { name: /position/i }))

    // Assert — real store state updated
    expect(useUIStore.getState().sortMode).toBe('position')
  })

  it('clicking Priority option calls setSortMode with priority', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<SortMenu onClose={() => {}} />)

    // Act
    await user.click(screen.getByRole('button', { name: /priority/i }))

    // Assert — real store state updated
    expect(useUIStore.getState().sortMode).toBe('priority')
  })

  it('clicking Due Date option calls setSortMode with due-date', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<SortMenu onClose={() => {}} />)

    // Act
    await user.click(screen.getByRole('button', { name: /due date/i }))

    // Assert — real store state updated
    expect(useUIStore.getState().sortMode).toBe('due-date')
  })

  it('active sort mode option is highlighted', () => {
    // Arrange — sortMode is 'priority' so the Priority button should be active
    useUIStore.setState({ sortMode: 'priority' })

    // Act
    render(<SortMenu onClose={() => {}} />)

    // Assert — active button has aria-pressed="true"; others do not
    expect(screen.getByRole('button', { name: /priority/i })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: /position/i })).not.toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: /due date/i })).not.toHaveAttribute('aria-pressed', 'true')
  })
})
