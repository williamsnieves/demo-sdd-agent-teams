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

// 6.1 — Priority type and styles
export type Priority = 'low' | 'medium' | 'high'

export const PRIORITY_STYLES: Record<Priority, string> = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-red-100 text-red-700',
}

// 2.4 — Task interface
export interface Task {
  id: string
  boardId: string
  columnId: string
  title: string
  description?: string
  priority: Priority
  dueDate?: string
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
