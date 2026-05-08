// 2.2 — BoardColor type union and Tailwind bg class mapping
export type BoardColor = 'blue' | 'dark' | 'green' | 'red' | 'orange'

export const BOARD_COLORS: Record<BoardColor, string> = {
  blue:   'bg-blue-500',
  dark:   'bg-gray-800',
  green:  'bg-green-500',
  red:    'bg-red-500',
  orange: 'bg-orange-400',
}

// 2.1 — Board interface
export interface Board {
  id: string
  name: string
  description?: string
  color: BoardColor
  createdAt: string
}

// 2.3 — Column interface
export interface Column {
  id: string
  boardId: string
  name: 'Todo' | 'Doing' | 'Done'
  position: 0 | 1 | 2
}

// 2.4 — Task interface
export interface Task {
  id: string
  boardId: string
  columnId: string
  title: string
  description?: string
  position: number
  createdAt: string
  updatedAt: string
}

// 2.5 — AppState interface
export interface AppState {
  version: '1'
  boards: Board[]
  columns: Column[]
  tasks: Task[]
  activeBoardId: string | null
}
