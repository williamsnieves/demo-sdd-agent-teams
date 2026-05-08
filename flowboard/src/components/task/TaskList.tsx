import { useBoardStore } from '../../store/useBoardStore'
import { useUIStore } from '../../store/useUIStore'
import type { Priority } from '../../types'
import TaskCard from './TaskCard'

interface Props { columnId: string }

export default function TaskList({ columnId }: Props) {
  const allTasks = useBoardStore((s) => s.tasks)
  const filterPriorities = useUIStore((s) => s.filterPriorities)
  const filterText = useUIStore((s) => s.filterText)
  const sortMode = useUIStore((s) => s.sortMode)

  const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 }

  let tasks = allTasks.filter((t) => t.columnId === columnId)

  // Apply priority filter
  if (filterPriorities.size > 0) {
    tasks = tasks.filter((t) => filterPriorities.has(t.priority))
  }

  // Apply text filter
  if (filterText.trim()) {
    const lower = filterText.toLowerCase()
    tasks = tasks.filter((t) => t.title.toLowerCase().includes(lower))
  }

  // Apply sort
  if (sortMode === 'priority') {
    tasks = [...tasks].sort((a, b) => {
      const diff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
      return diff !== 0 ? diff : a.position - b.position
    })
  } else if (sortMode === 'due-date') {
    tasks = [...tasks].sort((a, b) => {
      if (!a.dueDate && !b.dueDate) return a.position - b.position
      if (!a.dueDate) return 1
      if (!b.dueDate) return -1
      const diff = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      return diff !== 0 ? diff : a.position - b.position
    })
  } else {
    tasks = [...tasks].sort((a, b) => a.position - b.position)
  }

  return (
    <div className="flex flex-col gap-2">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  )
}
