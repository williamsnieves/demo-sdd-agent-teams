// Requirement: useUIStore filter actions (task 6.1)
// Requirement: useUIStore sort and view actions (task 6.2)

import { useUIStore } from './useUIStore'
import type { Priority } from '../types'

// ─── Default state snapshot (used by beforeEach reset) ───────────────────────
const defaults = {
  selectedTaskId: null,
  filterPriorities: new Set<Priority>(),
  filterText: '',
  sortMode: 'position' as const,
  viewMode: 'kanban' as const,
}

beforeEach(() => {
  useUIStore.setState({ ...defaults, filterPriorities: new Set<Priority>() })
})

// ─── Requirement: useUIStore filter actions ───────────────────────────────────

describe('useUIStore filter actions', () => {
  it('initial filterPriorities is an empty Set', () => {
    // Arrange
    // (state reset by beforeEach)

    // Act
    const { filterPriorities } = useUIStore.getState()

    // Assert
    expect(filterPriorities).toBeInstanceOf(Set)
    expect(filterPriorities.size).toBe(0)
  })

  it('setFilterPriorities updates the set', () => {
    // Arrange
    const newPriorities = new Set<Priority>(['high', 'medium'])

    // Act
    useUIStore.getState().setFilterPriorities(newPriorities)

    // Assert
    const { filterPriorities } = useUIStore.getState()
    expect(filterPriorities.has('high')).toBe(true)
    expect(filterPriorities.has('medium')).toBe(true)
    expect(filterPriorities.has('low')).toBe(false)
  })

  it('setFilterText updates filterText', () => {
    // Arrange
    const text = 'design system'

    // Act
    useUIStore.getState().setFilterText(text)

    // Assert
    expect(useUIStore.getState().filterText).toBe('design system')
  })

  it('clearFilters resets filterPriorities and filterText', () => {
    // Arrange
    useUIStore.getState().setFilterPriorities(new Set<Priority>(['high']))
    useUIStore.getState().setFilterText('some search')

    // Act
    useUIStore.getState().clearFilters()

    // Assert
    const { filterPriorities, filterText } = useUIStore.getState()
    expect(filterPriorities.size).toBe(0)
    expect(filterText).toBe('')
  })

  it('resetBoardUIState resets all four fields to defaults', () => {
    // Arrange
    useUIStore.getState().setFilterPriorities(new Set<Priority>(['low']))
    useUIStore.getState().setFilterText('something')
    useUIStore.getState().setSortMode('priority')
    useUIStore.getState().setViewMode('list')

    // Act
    useUIStore.getState().resetBoardUIState()

    // Assert
    const { filterPriorities, filterText, sortMode, viewMode } = useUIStore.getState()
    expect(filterPriorities.size).toBe(0)
    expect(filterText).toBe('')
    expect(sortMode).toBe('position')
    expect(viewMode).toBe('kanban')
  })
})

// ─── Requirement: useUIStore sort and view actions ────────────────────────────

describe('useUIStore sort and view actions', () => {
  it('initial sortMode is position', () => {
    // Arrange
    // (state reset by beforeEach)

    // Act
    const { sortMode } = useUIStore.getState()

    // Assert
    expect(sortMode).toBe('position')
  })

  it('setSortMode updates sortMode', () => {
    // Arrange
    // sortMode starts as 'position'

    // Act
    useUIStore.getState().setSortMode('priority')

    // Assert
    expect(useUIStore.getState().sortMode).toBe('priority')
  })

  it('initial viewMode is kanban', () => {
    // Arrange
    // (state reset by beforeEach)

    // Act
    const { viewMode } = useUIStore.getState()

    // Assert
    expect(viewMode).toBe('kanban')
  })

  it('setViewMode toggles viewMode', () => {
    // Arrange
    // viewMode starts as 'kanban'

    // Act
    useUIStore.getState().setViewMode('list')

    // Assert
    expect(useUIStore.getState().viewMode).toBe('list')
  })

  it('resetBoardUIState resets sortMode and viewMode', () => {
    // Arrange
    useUIStore.getState().setSortMode('due-date')
    useUIStore.getState().setViewMode('list')

    // Act
    useUIStore.getState().resetBoardUIState()

    // Assert
    expect(useUIStore.getState().sortMode).toBe('position')
    expect(useUIStore.getState().viewMode).toBe('kanban')
  })
})
