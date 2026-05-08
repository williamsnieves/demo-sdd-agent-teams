import { useEffect, useState } from 'react'
import { useBoardStore } from '../../store/useBoardStore'
import { useUIStore } from '../../store/useUIStore'
import type { Priority } from '../../types'

export default function TaskDetailPanel() {
  const selectedTaskId = useUIStore((s) => s.selectedTaskId)
  const closePanel = useUIStore((s) => s.closePanel)

  const allTasks = useBoardStore((s) => s.tasks)
  const columns = useBoardStore((s) => s.columns)
  const updateTask = useBoardStore((s) => s.updateTask)
  const deleteTask = useBoardStore((s) => s.deleteTask)
  const moveTask = useBoardStore((s) => s.moveTask)
  const reorderTask = useBoardStore((s) => s.reorderTask)

  const task = allTasks.find((t) => t.id === selectedTaskId) ?? null

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState<'Todo' | 'Doing' | 'Done'>('Todo')
  const [titleError, setTitleError] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [dueDate, setDueDate] = useState('')

  useEffect(() => {
    if (task) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional form state sync when selected task ID changes
      setTitle(task.title)
      setDescription(task.description ?? '')
      const col = columns.find((c) => c.id === task.columnId)
      setStatus((col?.name ?? 'Todo') as 'Todo' | 'Doing' | 'Done')
      setTitleError('')
      setPriority(task.priority)
      setDueDate(task.dueDate ?? '')
    }
  }, [task?.id])

  const columnTaskCount = task
    ? allTasks.filter((t) => t.columnId === task.columnId).length
    : 0

  const isOpen = !!selectedTaskId

  function handleSave() {
    if (!title.trim()) {
      setTitleError('Title is required')
      return
    }
    if (!task) return

    updateTask(task.id, {
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      dueDate: dueDate || undefined,
    })

    const currentCol = columns.find((c) => c.id === task.columnId)
    if (currentCol && currentCol.name !== status) {
      const targetCol = columns.find(
        (c) => c.boardId === currentCol.boardId && c.name === status
      )
      if (targetCol) moveTask(task.id, targetCol.id)
    }

    closePanel()
  }

  function handleDelete() {
    if (!task) return
    deleteTask(task.id)
    closePanel()
  }

  const taskRef = task ? `FB-${task.id.slice(0, 8).toUpperCase()} • TASK DETAILS` : ''

  return (
    <>
      {/* 10.11 — Backdrop */}
      {isOpen && (
        <div className="fixed inset-0 bg-transparent z-30" onClick={closePanel} />
      )}

      {/* 10.1 — Panel */}
      <div
        className={`fixed inset-y-0 right-0 w-96 bg-white shadow-2xl z-40 flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {task && (
          <>
            {/* 10.2 — Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 shrink-0">
              <span className="text-xs font-mono text-gray-400">{taskRef}</span>
              <button
                onClick={closePanel}
                aria-label="Close panel"
                className="text-gray-400 hover:text-gray-600 text-xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
              {/* 10.3 — Title */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Task Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => { setTitle(e.target.value); setTitleError('') }}
                  className="border-b-2 border-blue-500 focus:outline-none w-full text-xl font-semibold pb-1"
                />
                {titleError && (
                  <p className="text-red-500 text-sm mt-1">{titleError}</p>
                )}
              </div>

              {/* 10.4 — Status */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Status
                </label>
                <select
                  aria-label="Status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'Todo' | 'Doing' | 'Done')}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                >
                  <option value="Todo">Todo</option>
                  <option value="Doing">Doing</option>
                  <option value="Done">Done</option>
                </select>
              </div>

              {/* 6.5 — Priority */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Priority
                </label>
                <select
                  aria-label="Priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as Priority)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                >
                  <option value="low">low</option>
                  <option value="medium">medium</option>
                  <option value="high">high</option>
                </select>
              </div>

              {/* 6.6 — Due date */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Due date
                </label>
                <input
                  type="date"
                  aria-label="Due date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              {/* 10.5 — Description */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full border rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              {/* 10.6 — Reorder */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Reorder
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => reorderTask(task.id, 'up')}
                    disabled={task.position === 0}
                    aria-label="Move up"
                    className="px-3 py-1 border rounded-lg text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => reorderTask(task.id, 'down')}
                    disabled={task.position === columnTaskCount - 1}
                    aria-label="Move down"
                    className="px-3 py-1 border rounded-lg text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    ↓
                  </button>
                </div>
              </div>
            </div>

            {/* 10.7 — Action row */}
            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between shrink-0">
              <button
                onClick={handleDelete}
                className="text-sm text-red-500 hover:text-red-700 transition-colors"
              >
                Delete Task
              </button>
              <div className="flex gap-2">
                <button
                  onClick={closePanel}
                  className="text-sm text-gray-500 hover:text-gray-700 px-3 py-1"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="text-sm bg-blue-600 text-white rounded-lg px-4 py-1 hover:bg-blue-700 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  )
}
