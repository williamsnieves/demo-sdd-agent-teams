import { useBoardStore } from '../../store/useBoardStore'
import { useUIStore } from '../../store/useUIStore'
import type { Priority, Task } from '../../types'

const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 }

const PRIORITY_STYLES: Record<Priority, string> = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-yellow-100 text-yellow-700',
  low: 'bg-green-100 text-green-700',
}

function filterAndSort(
  tasks: Task[],
  filterPriorities: Set<Priority>,
  filterText: string,
  sortMode: 'position' | 'priority' | 'due-date',
): Task[] {
  let result = [...tasks]

  if (filterPriorities.size > 0) {
    result = result.filter((t) => filterPriorities.has(t.priority))
  }

  if (filterText.trim()) {
    const lower = filterText.toLowerCase()
    result = result.filter((t) => t.title.toLowerCase().includes(lower))
  }

  if (sortMode === 'priority') {
    result.sort((a, b) => {
      const diff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
      return diff !== 0 ? diff : a.position - b.position
    })
  } else if (sortMode === 'due-date') {
    result.sort((a, b) => {
      if (!a.dueDate && !b.dueDate) return a.position - b.position
      if (!a.dueDate) return 1
      if (!b.dueDate) return -1
      const diff = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      return diff !== 0 ? diff : a.position - b.position
    })
  } else {
    result.sort((a, b) => a.position - b.position)
  }

  return result
}

export default function ListView() {
  const activeBoardId = useBoardStore((s) => s.activeBoardId)
  const columns = useBoardStore((s) => s.columns)
  const allTasks = useBoardStore((s) => s.tasks)

  const filterPriorities = useUIStore((s) => s.filterPriorities)
  const filterText = useUIStore((s) => s.filterText)
  const sortMode = useUIStore((s) => s.sortMode)
  const openPanel = useUIStore((s) => s.openPanel)

  const boardColumns = [...columns]
    .filter((c) => c.boardId === activeBoardId)
    .sort((a, b) => a.position - b.position)

  return (
    <div className="flex flex-col gap-6 p-6 overflow-y-auto">
      {boardColumns.map((col) => {
        const colTasks = allTasks.filter((t) => t.columnId === col.id)
        const visibleTasks = filterAndSort(colTasks, filterPriorities, filterText, sortMode)

        return (
          <section key={col.id}>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
              {col.name}
            </h2>
            {visibleTasks.length === 0 ? (
              <p className="text-sm text-gray-400 italic">No tasks</p>
            ) : (
              <div className="flex flex-col gap-1">
                {visibleTasks.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => openPanel(task.id)}
                    className="flex items-center gap-3 text-left px-3 py-2 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200 w-full"
                  >
                    <span className="flex-1 text-sm text-gray-800">{task.title}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${PRIORITY_STYLES[task.priority]}`}>
                      {task.priority}
                    </span>
                    {task.dueDate && (
                      <span className="text-xs text-gray-400">
                        {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}
