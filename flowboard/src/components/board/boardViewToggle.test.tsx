// Requirement: User can toggle between Kanban view and List view (board-view-toggle spec)

import { render, screen, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useBoardStore } from '../../store/useBoardStore'
import { useUIStore } from '../../store/useUIStore'
import BoardHeader from './BoardHeader'
import BoardView from './BoardView'
import type { Board, Column } from '../../types'

// ─── Fixtures ─────────────────────────────────────────────────────────────────

function makeBoard(overrides: Partial<Board> = {}): Board {
  return { id: 'b1', name: 'Sprint Board', color: 'blue', createdAt: new Date().toISOString(), ...overrides }
}

function makeColumn(overrides: Partial<Column> = {}): Column {
  return { id: 'c1', boardId: 'b1', name: 'Todo', position: 0, ...overrides }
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

// ─── Requirement: User can toggle between Kanban view and List view ────────────

describe('User can toggle between Kanban view and List view', () => {
  it('board view button toggles to list view', async () => {
    // Arrange — start in kanban mode; button reads "List View" (inviting switch to list)
    useUIStore.setState({ viewMode: 'kanban' })
    const user = userEvent.setup()
    render(<BoardHeader board={makeBoard()} />)

    // Act — click "List View" button to switch to list mode
    await user.click(screen.getByRole('button', { name: /list view/i }))

    // Assert — real store reflects the switch to list mode
    expect(useUIStore.getState().viewMode).toBe('list')
  })

  it('board view button toggles back to kanban view', async () => {
    // Arrange — start in list mode; button reads "Board View" (inviting switch back)
    useUIStore.setState({ viewMode: 'list' })
    const user = userEvent.setup()
    render(<BoardHeader board={makeBoard()} />)

    // Act — click "Board View" button to switch back to kanban mode
    await user.click(screen.getByRole('button', { name: /board view/i }))

    // Assert — real store reflects the switch back to kanban
    expect(useUIStore.getState().viewMode).toBe('kanban')
  })

  it('board switch resets view to kanban', () => {
    // Arrange — active board b1 in list mode with non-default sort/filter state
    useUIStore.setState({ viewMode: 'list', sortMode: 'priority', filterText: 'foo', filterPriorities: new Set() })
    useBoardStore.setState({
      boards:        [makeBoard()],
      columns:       [makeColumn()],
      tasks:         [],
      activeBoardId: 'b1',
    })
    const { rerender } = render(<BoardView />)

    // Act — simulate board switch; changing activeBoardId triggers useEffect → resetBoardUIState
    act(() => { useBoardStore.setState({ activeBoardId: null }) })
    rerender(<BoardView />)

    // Assert — resetBoardUIState has run; viewMode, sortMode, filterText back to defaults
    expect(useUIStore.getState().viewMode).toBe('kanban')
    expect(useUIStore.getState().sortMode).toBe('position')
    expect(useUIStore.getState().filterText).toBe('')
  })
})
