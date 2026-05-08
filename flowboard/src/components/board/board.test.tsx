// Requirement: User can view the board with its columns
// Scenario: Board view, header, column list, column, column header

import { render, screen } from '@testing-library/react'
import { useBoardStore } from '../../store/useBoardStore'
import BoardView from './BoardView'
import BoardHeader from './BoardHeader'
import ColumnList from './ColumnList'
import Column from './Column'
import ColumnHeader from './ColumnHeader'
import type { Board, Column as ColumnType } from '../../types'

function makeBoard(overrides: Partial<Board> = {}): Board {
  return { id: 'b1', name: 'Test Board', color: 'blue', createdAt: new Date().toISOString(), ...overrides }
}

function makeColumn(overrides: Partial<ColumnType> = {}): ColumnType {
  return { id: 'c1', boardId: 'b1', name: 'Todo', position: 0, ...overrides }
}

beforeEach(() => {
  localStorage.clear()
  useBoardStore.setState({ boards: [], columns: [], tasks: [], activeBoardId: null })
})

// ─── BoardView ────────────────────────────────────────────────────────────────

// Requirement: Board view displays active board columns
describe('Board view displays active board columns', () => {
  it('renders nothing when no activeBoardId is set', () => {
    // Arrange — store has activeBoardId: null (set in beforeEach)

    // Act
    const { container } = render(<BoardView />)

    // Assert
    expect(container).toBeEmptyDOMElement()
  })

  it('renders all three column names when activeBoardId is set', () => {
    // Arrange
    useBoardStore.setState({
      boards: [makeBoard()],
      columns: [
        makeColumn({ id: 'c1', name: 'Todo', position: 0 }),
        makeColumn({ id: 'c2', name: 'Doing', position: 1 }),
        makeColumn({ id: 'c3', name: 'Done', position: 2 }),
      ],
      tasks: [],
      activeBoardId: 'b1',
    })

    // Act
    render(<BoardView />)

    // Assert
    expect(screen.getByText('Todo')).toBeInTheDocument()
    expect(screen.getByText('Doing')).toBeInTheDocument()
    expect(screen.getByText('Done')).toBeInTheDocument()
  })

  it('renders the board header with the board name', () => {
    // Arrange
    useBoardStore.setState({
      boards: [makeBoard({ name: 'Active Sprint' })],
      columns: [makeColumn({ id: 'c1', name: 'Todo', position: 0 })],
      tasks: [],
      activeBoardId: 'b1',
    })

    // Act
    render(<BoardView />)

    // Assert
    expect(screen.getByRole('heading', { name: /Active Sprint/i })).toBeInTheDocument()
  })
})

// ─── BoardHeader ──────────────────────────────────────────────────────────────

// Requirement: Board header shows breadcrumb and board title
describe('Board header shows breadcrumb and board title', () => {
  it('displays breadcrumb text containing "Projects" and the board name', () => {
    // Arrange
    const board = makeBoard({ name: 'My Sprint' })

    // Act
    render(<BoardHeader board={board} />)

    // Assert — breadcrumb <p> contains both "Projects" and the board name
    expect(screen.getByText(/Projects/)).toBeInTheDocument()
    expect(screen.getAllByText(/My Sprint/).length).toBeGreaterThanOrEqual(1)
  })

  it('shows board name as the main heading', () => {
    // Arrange
    const board = makeBoard({ name: 'Design System' })

    // Act
    render(<BoardHeader board={board} />)

    // Assert
    expect(screen.getByRole('heading', { name: /Design System/i })).toBeInTheDocument()
  })

  it('renders a Filter button', () => {
    // Arrange
    const board = makeBoard()

    // Act
    render(<BoardHeader board={board} />)

    // Assert
    expect(screen.getByRole('button', { name: /filter/i })).toBeInTheDocument()
  })

  it('renders a Sort button', () => {
    // Arrange
    const board = makeBoard()

    // Act
    render(<BoardHeader board={board} />)

    // Assert
    expect(screen.getByRole('button', { name: /sort/i })).toBeInTheDocument()
  })

  it('renders a view mode toggle button', () => {
    // Arrange — default viewMode is 'kanban' so button reads "List View"
    const board = makeBoard()

    // Act
    render(<BoardHeader board={board} />)

    // Assert — button present (label is "List View" in kanban mode, "Board View" in list mode)
    expect(screen.getByRole('button', { name: /list view|board view/i })).toBeInTheDocument()
  })
})

// ─── ColumnList ───────────────────────────────────────────────────────────────

// Requirement: Columns render in position order inside a horizontal scroll container
describe('Columns render in position order inside a horizontal scroll container', () => {
  it('renders all three passed columns', () => {
    // Arrange
    const cols: ColumnType[] = [
      makeColumn({ id: 'c1', name: 'Todo', position: 0 }),
      makeColumn({ id: 'c2', name: 'Doing', position: 1 }),
      makeColumn({ id: 'c3', name: 'Done', position: 2 }),
    ]
    useBoardStore.setState({ tasks: [], columns: cols })

    // Act
    render(<ColumnList columns={cols} />)

    // Assert
    expect(screen.getByText('Todo')).toBeInTheDocument()
    expect(screen.getByText('Doing')).toBeInTheDocument()
    expect(screen.getByText('Done')).toBeInTheDocument()
  })

  it('container has flex and overflow-x-auto classes', () => {
    // Arrange
    const cols: ColumnType[] = [makeColumn()]
    useBoardStore.setState({ tasks: [], columns: cols })

    // Act
    const { container } = render(<ColumnList columns={cols} />)
    const wrapper = container.firstChild as HTMLElement

    // Assert
    expect(wrapper.classList.contains('flex')).toBe(true)
    expect(wrapper.classList.contains('overflow-x-auto')).toBe(true)
  })
})

// ─── Column ───────────────────────────────────────────────────────────────────

// Requirement: Each column is styled as a card container
describe('Each column is styled as a card container', () => {
  it('has bg-gray-100 class', () => {
    // Arrange
    const col = makeColumn()
    useBoardStore.setState({ tasks: [], columns: [col] })

    // Act
    const { container } = render(<Column column={col} />)
    const div = container.firstChild as HTMLElement

    // Assert
    expect(div.classList.contains('bg-gray-100')).toBe(true)
  })

  it('has rounded-xl class', () => {
    // Arrange
    const col = makeColumn()
    useBoardStore.setState({ tasks: [], columns: [col] })

    // Act
    const { container } = render(<Column column={col} />)
    const div = container.firstChild as HTMLElement

    // Assert
    expect(div.classList.contains('rounded-xl')).toBe(true)
  })

  it('has w-72 and min-h-64 classes', () => {
    // Arrange
    const col = makeColumn()
    useBoardStore.setState({ tasks: [], columns: [col] })

    // Act
    const { container } = render(<Column column={col} />)
    const div = container.firstChild as HTMLElement

    // Assert
    expect(div.classList.contains('w-72')).toBe(true)
    expect(div.classList.contains('min-h-64')).toBe(true)
  })

  it('has flex flex-col and p-3 classes', () => {
    // Arrange
    const col = makeColumn()
    useBoardStore.setState({ tasks: [], columns: [col] })

    // Act
    const { container } = render(<Column column={col} />)
    const div = container.firstChild as HTMLElement

    // Assert
    expect(div.classList.contains('flex')).toBe(true)
    expect(div.classList.contains('flex-col')).toBe(true)
    expect(div.classList.contains('p-3')).toBe(true)
  })
})

// ─── ColumnHeader ─────────────────────────────────────────────────────────────

// Requirement: Column header shows name and task count badge
describe('Column header shows name and task count badge', () => {
  it('displays the column name', () => {
    // Arrange
    const col = makeColumn({ name: 'Doing' })
    useBoardStore.setState({ tasks: [], columns: [col] })

    // Act
    render(<ColumnHeader column={col} />)

    // Assert
    expect(screen.getByText('Doing')).toBeInTheDocument()
  })

  it('shows task count of 0 when the column has no tasks', () => {
    // Arrange
    const col = makeColumn({ id: 'c1' })
    useBoardStore.setState({ tasks: [], columns: [col] })

    // Act
    render(<ColumnHeader column={col} />)

    // Assert
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('shows the correct task count when tasks exist in the column', () => {
    // Arrange
    const col = makeColumn({ id: 'c1', boardId: 'b1' })
    useBoardStore.setState({
      columns: [col],
      tasks: [
        { id: 't1', boardId: 'b1', columnId: 'c1', title: 'T1', position: 0, createdAt: '', updatedAt: '' },
        { id: 't2', boardId: 'b1', columnId: 'c1', title: 'T2', position: 1, createdAt: '', updatedAt: '' },
      ],
    })

    // Act
    render(<ColumnHeader column={col} />)

    // Assert
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('task count badge has bg-gray-200 and rounded-full classes', () => {
    // Arrange
    const col = makeColumn({ id: 'c1' })
    useBoardStore.setState({ tasks: [], columns: [col] })

    // Act
    render(<ColumnHeader column={col} />)
    const badge = screen.getByText('0')

    // Assert
    expect(badge.classList.contains('bg-gray-200')).toBe(true)
    expect(badge.classList.contains('rounded-full')).toBe(true)
  })
})
