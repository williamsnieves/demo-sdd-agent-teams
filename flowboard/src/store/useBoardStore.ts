import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Board, Column, Task, AppState, BoardColor, Priority } from '../types'

// ─── 3.9 Pure helper ─────────────────────────────────────────────────────────
// Sorts tasks in `columnId` by current position and reassigns 0..N-1;
// tasks in other columns are returned unchanged.
function renumberColumn(tasks: Task[], columnId: string): Task[] {
  const col = tasks
    .filter((t) => t.columnId === columnId)
    .sort((a, b) => a.position - b.position)
    .map((t, i) => ({ ...t, position: i }))
  const others = tasks.filter((t) => t.columnId !== columnId)
  return [...others, ...col]
}

// ─── Actions interface ────────────────────────────────────────────────────────
interface BoardActions {
  createBoard: (name: string, description: string | undefined, color: BoardColor) => void
  setActiveBoard: (boardId: string) => void
  renameBoard: (boardId: string, name: string) => void
  deleteBoard: (boardId: string) => void
  createTask: (columnId: string, title: string, priority?: Priority, dueDate?: string) => void
  updateTask: (taskId: string, changes: Partial<Pick<Task, 'title' | 'description' | 'priority' | 'dueDate'>>) => void
  deleteTask: (taskId: string) => void
  moveTask: (taskId: string, targetColumnId: string) => void
  reorderTask: (taskId: string, direction: 'up' | 'down') => void
}

// ─── 3.1 Initial state ────────────────────────────────────────────────────────
const initialState: AppState = {
  version: '1',
  boards: [],
  columns: [],
  tasks: [],
  activeBoardId: null,
}

// ─── Store — 4.1 wrapped with persist ────────────────────────────────────────
export const useBoardStore = create<AppState & BoardActions>()(
  persist(
    (set) => ({
      ...initialState,

      // 3.2 — createBoard
      createBoard: (name, description, color) => {
        const boardId = crypto.randomUUID()
        const now = new Date().toISOString()

        const board: Board = { id: boardId, name, description, color, createdAt: now }

        const columns: Column[] = [
          { id: crypto.randomUUID(), boardId, name: 'Todo',  position: 0 },
          { id: crypto.randomUUID(), boardId, name: 'Doing', position: 1 },
          { id: crypto.randomUUID(), boardId, name: 'Done',  position: 2 },
        ]

        set((state) => ({
          boards: [...state.boards, board],
          columns: [...state.columns, ...columns],
          activeBoardId: boardId,
        }))
      },

      // 3.3 — setActiveBoard
      setActiveBoard: (boardId) => set({ activeBoardId: boardId }),

      // 1.1 — renameBoard
      renameBoard: (boardId, name) => {
        if (!name.trim()) return
        set((state) => ({
          boards: state.boards.map((b) =>
            b.id === boardId ? { ...b, name } : b
          ),
        }))
      },

      // 1.2 — deleteBoard
      deleteBoard: (boardId) => {
        set((state) => {
          const remaining = state.boards.filter((b) => b.id !== boardId)
          return {
            boards: remaining,
            columns: state.columns.filter((c) => c.boardId !== boardId),
            tasks: state.tasks.filter((t) => t.boardId !== boardId),
            activeBoardId: remaining[0]?.id ?? null,
          }
        })
      },

      // 3.4 — createTask
      createTask: (columnId, title, priority, dueDate) => {
        const now = new Date().toISOString()
        const validPriorities: Priority[] = ['low', 'medium', 'high']
        const resolvedPriority: Priority =
          priority && validPriorities.includes(priority) ? priority : 'medium'
        set((state) => {
          const position = state.tasks.filter((t) => t.columnId === columnId).length
          const boardId = state.columns.find((c) => c.id === columnId)?.boardId ?? ''
          const task: Task = {
            id: crypto.randomUUID(),
            boardId,
            columnId,
            title,
            priority: resolvedPriority,
            dueDate: dueDate && !isNaN(new Date(dueDate).getTime()) ? dueDate : undefined,
            position,
            createdAt: now,
            updatedAt: now,
          }
          return { tasks: [...state.tasks, task] }
        })
      },

      // 3.5 — updateTask
      updateTask: (taskId, changes) => {
        const now = new Date().toISOString()
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId ? { ...t, ...changes, updatedAt: now } : t
          ),
        }))
      },

      // 3.6 — deleteTask
      deleteTask: (taskId) => {
        set((state) => {
          const task = state.tasks.find((t) => t.id === taskId)
          if (!task) return {}
          const without = state.tasks.filter((t) => t.id !== taskId)
          return { tasks: renumberColumn(without, task.columnId) }
        })
      },

      // 3.7 — moveTask
      moveTask: (taskId, targetColumnId) => {
        set((state) => {
          const task = state.tasks.find((t) => t.id === taskId)
          if (!task || task.columnId === targetColumnId) return {}

          const sourceColumnId = task.columnId
          const positionInTarget = state.tasks.filter(
            (t) => t.columnId === targetColumnId
          ).length

          const updated = state.tasks.map((t) =>
            t.id === taskId
              ? { ...t, columnId: targetColumnId, position: positionInTarget }
              : t
          )

          return {
            tasks: renumberColumn(
              renumberColumn(updated, sourceColumnId),
              targetColumnId
            ),
          }
        })
      },

      // 3.8 — reorderTask
      reorderTask: (taskId, direction) => {
        set((state) => {
          const task = state.tasks.find((t) => t.id === taskId)
          if (!task) return {}

          const targetPosition = direction === 'up' ? task.position - 1 : task.position + 1
          const sibling = state.tasks.find(
            (t) => t.columnId === task.columnId && t.position === targetPosition
          )
          if (!sibling) return {} // at boundary — no-op

          return {
            tasks: state.tasks.map((t) => {
              if (t.id === taskId) return { ...t, position: targetPosition }
              if (t.id === sibling.id) return { ...t, position: task.position }
              return t
            }),
          }
        })
      },
    }),
    // ─── 4.1 persist options ─────────────────────────────────────────────────
    {
      name: 'flowboard_state',
      // 4.3 — onRehydrateStorage: validate version, reset if invalid.
      // Read raw localStorage to check the *stored* version before Zustand's
      // shallow-merge backfills version:'1' from initialState (which would
      // mask a missing-version entry as valid).
      onRehydrateStorage: () => (hydratedState) => {
        const raw = localStorage.getItem('flowboard_state')
        let storedVersion: unknown = undefined
        try {
          storedVersion = raw ? JSON.parse(raw)?.state?.version : undefined
        } catch { /* ignore parse errors */ }
        if (!hydratedState || storedVersion !== '1') {
          useBoardStore.setState({ ...initialState })
        } else {
          // Backfill missing priority/dueDate on legacy tasks
          const backfilled = hydratedState.tasks.map((t) => ({
            ...t,
            priority: (['low', 'medium', 'high'] as Priority[]).includes(t.priority as Priority)
              ? t.priority
              : 'medium' as Priority,
            dueDate: t.dueDate || undefined,
          }))
          useBoardStore.setState({ tasks: backfilled })
        }
      },
    }
  )
)
