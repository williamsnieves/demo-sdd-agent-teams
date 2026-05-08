// Requirement: Domain data model
// Scenario: All interfaces are correctly typed and exported

import { BOARD_COLORS } from './index'
import type { Board, BoardColor, Column, Task, AppState } from './index'

describe('Domain data model', () => {

  // ─── Board interface ──────────────────────────────────────────────────────

  describe('Board interface', () => {
    it('accepts a valid Board with all required fields', () => {
      // Arrange
      const board: Board = {
        id: 'abc-123',
        name: 'Sprint Board',
        color: 'blue',
        createdAt: new Date().toISOString(),
      }

      // Act

      // Assert
      expect(board.id).toBe('abc-123')
      expect(board.name).toBe('Sprint Board')
      expect(board.color).toBe('blue')
      expect(typeof board.createdAt).toBe('string')
    })

    it('accepts a Board with optional description present', () => {
      // Arrange
      const board: Board = {
        id: 'abc-456',
        name: 'Marketing Board',
        description: 'Q4 marketing tasks',
        color: 'green',
        createdAt: new Date().toISOString(),
      }

      // Act

      // Assert
      expect(board.description).toBe('Q4 marketing tasks')
    })

    it('accepts a Board without optional description (undefined)', () => {
      // Arrange
      const board: Board = {
        id: 'abc-789',
        name: 'Minimal Board',
        color: 'red',
        createdAt: new Date().toISOString(),
      }

      // Act

      // Assert
      expect(board.description).toBeUndefined()
    })

    it('accepts all five BoardColor values on a Board', () => {
      // Arrange
      const colors: BoardColor[] = ['blue', 'dark', 'green', 'red', 'orange']

      // Act

      // Assert
      colors.forEach(color => {
        const board: Board = {
          id: `id-${color}`,
          name: `Board ${color}`,
          color,
          createdAt: new Date().toISOString(),
        }
        expect(board.color).toBe(color)
      })
    })
  })

  // ─── BoardColor type and BOARD_COLORS runtime map ─────────────────────────

  describe('BoardColor type and BOARD_COLORS map', () => {
    it('BOARD_COLORS contains exactly 5 entries', () => {
      // Arrange

      // Act
      const keys = Object.keys(BOARD_COLORS)

      // Assert
      expect(keys).toHaveLength(5)
    })

    it('BOARD_COLORS has a key for every BoardColor value', () => {
      // Arrange
      const expectedColors: BoardColor[] = ['blue', 'dark', 'green', 'red', 'orange']

      // Act

      // Assert
      expectedColors.forEach(color => {
        expect(BOARD_COLORS).toHaveProperty(color)
      })
    })

    it('each BOARD_COLORS value is a non-empty Tailwind bg class string', () => {
      // Arrange
      const expectedColors: BoardColor[] = ['blue', 'dark', 'green', 'red', 'orange']

      // Act

      // Assert
      expectedColors.forEach(color => {
        const cssClass = BOARD_COLORS[color]
        expect(typeof cssClass).toBe('string')
        expect(cssClass.length).toBeGreaterThan(0)
        expect(cssClass).toMatch(/^bg-/)
      })
    })

    it('all five BOARD_COLORS values are distinct strings', () => {
      // Arrange
      const values = Object.values(BOARD_COLORS)

      // Act
      const uniqueValues = new Set(values)

      // Assert
      expect(uniqueValues.size).toBe(5)
    })
  })

  // ─── Column interface ─────────────────────────────────────────────────────

  describe('Column interface', () => {
    it('accepts a valid "Todo" column at position 0', () => {
      // Arrange
      const column: Column = {
        id: 'col-1',
        boardId: 'board-1',
        name: 'Todo',
        position: 0,
      }

      // Act

      // Assert
      expect(column.name).toBe('Todo')
      expect(column.position).toBe(0)
      expect(column.boardId).toBe('board-1')
    })

    it('accepts a valid "Doing" column at position 1', () => {
      // Arrange
      const column: Column = {
        id: 'col-2',
        boardId: 'board-1',
        name: 'Doing',
        position: 1,
      }

      // Act

      // Assert
      expect(column.name).toBe('Doing')
      expect(column.position).toBe(1)
    })

    it('accepts a valid "Done" column at position 2', () => {
      // Arrange
      const column: Column = {
        id: 'col-3',
        boardId: 'board-1',
        name: 'Done',
        position: 2,
      }

      // Act

      // Assert
      expect(column.name).toBe('Done')
      expect(column.position).toBe(2)
    })
  })

  // ─── Task interface ───────────────────────────────────────────────────────

  describe('Task interface', () => {
    it('accepts a valid Task with all required fields', () => {
      // Arrange
      const now = new Date().toISOString()
      const task: Task = {
        id: 'task-1',
        boardId: 'board-1',
        columnId: 'col-1',
        title: 'Write tests',
        position: 0,
        createdAt: now,
        updatedAt: now,
      }

      // Act

      // Assert
      expect(task.id).toBe('task-1')
      expect(task.title).toBe('Write tests')
      expect(task.position).toBe(0)
      expect(task.createdAt).toBe(now)
      expect(task.updatedAt).toBe(now)
    })

    it('accepts a Task with optional description present', () => {
      // Arrange
      const now = new Date().toISOString()
      const task: Task = {
        id: 'task-2',
        boardId: 'board-1',
        columnId: 'col-2',
        title: 'Review PR',
        description: 'Check the diff carefully',
        position: 1,
        createdAt: now,
        updatedAt: now,
      }

      // Act

      // Assert
      expect(task.description).toBe('Check the diff carefully')
    })

    it('accepts a Task without optional description (undefined)', () => {
      // Arrange
      const now = new Date().toISOString()
      const task: Task = {
        id: 'task-3',
        boardId: 'board-1',
        columnId: 'col-1',
        title: 'Deploy',
        position: 2,
        createdAt: now,
        updatedAt: now,
      }

      // Act

      // Assert
      expect(task.description).toBeUndefined()
    })

    it('accepts a Task with a non-zero position', () => {
      // Arrange
      const now = new Date().toISOString()
      const task: Task = {
        id: 'task-4',
        boardId: 'board-1',
        columnId: 'col-1',
        title: 'Fourth task',
        position: 3,
        createdAt: now,
        updatedAt: now,
      }

      // Act

      // Assert
      expect(task.position).toBe(3)
    })
  })

  // ─── AppState interface ───────────────────────────────────────────────────

  describe('AppState interface', () => {
    it('accepts a valid AppState with version "1" and empty collections', () => {
      // Arrange
      const state: AppState = {
        version: '1',
        boards: [],
        columns: [],
        tasks: [],
        activeBoardId: null,
      }

      // Act

      // Assert
      expect(state.version).toBe('1')
      expect(state.boards).toHaveLength(0)
      expect(state.columns).toHaveLength(0)
      expect(state.tasks).toHaveLength(0)
      expect(state.activeBoardId).toBeNull()
    })

    it('accepts an AppState with activeBoardId set to a string', () => {
      // Arrange
      const state: AppState = {
        version: '1',
        boards: [],
        columns: [],
        tasks: [],
        activeBoardId: 'board-abc',
      }

      // Act

      // Assert
      expect(state.activeBoardId).toBe('board-abc')
    })

    it('accepts a fully-populated AppState with boards, columns, and tasks', () => {
      // Arrange
      const now = new Date().toISOString()
      const board: Board = {
        id: 'b1',
        name: 'Q4 Sprint',
        color: 'blue',
        createdAt: now,
      }
      const column: Column = { id: 'c1', boardId: 'b1', name: 'Todo', position: 0 }
      const task: Task = {
        id: 't1',
        boardId: 'b1',
        columnId: 'c1',
        title: 'First task',
        priority: 'medium',
        position: 0,
        createdAt: now,
        updatedAt: now,
      }
      const state: AppState = {
        version: '1',
        boards: [board],
        columns: [column],
        tasks: [task],
        activeBoardId: 'b1',
      }

      // Act

      // Assert
      expect(state.boards).toHaveLength(1)
      expect(state.columns).toHaveLength(1)
      expect(state.tasks).toHaveLength(1)
      expect(state.boards[0].name).toBe('Q4 Sprint')
      expect(state.columns[0].name).toBe('Todo')
      expect(state.tasks[0].title).toBe('First task')
      expect(state.activeBoardId).toBe('b1')
    })
  })
})
