import { useRef, useState } from 'react'
import { useBoardStore } from '../../store/useBoardStore'
import type { Priority } from '../../types'

interface Props { columnId: string }

export default function AddTaskButton({ columnId }: Props) {
  const createTask = useBoardStore((s) => s.createTask)
  const [adding, setAdding] = useState(false)
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [dueDate, setDueDate] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  function handleOpen() {
    setAdding(true)
    setTitle('')
    setError('')
    setTimeout(() => inputRef.current?.focus(), 0)
  }

  function submit() {
    if (!title.trim()) {
      setError('Title is required')
      return
    }
    createTask(columnId, title.trim(), priority, dueDate || undefined)
    setTitle('')
    setPriority('medium')
    setDueDate('')
    setAdding(false)
    setError('')
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault()
      submit()
    }
  }

  if (adding) {
    return (
      <div
        className="mt-2"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            if (title.trim()) submit(); else { setAdding(false); setError('') }
          }
        }}
      >
        <input
          ref={inputRef}
          type="text"
          value={title}
          onChange={(e) => { setTitle(e.target.value); setError('') }}
          onKeyDown={handleKeyDown}
          placeholder="Task title…"
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        <select
          aria-label="Priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className="mt-2 w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <label className="block mt-2 text-xs text-gray-500">
          Due date
          <input
            type="date"
            aria-label="Due date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </label>
      </div>
    )
  }

  return (
    <button
      onClick={handleOpen}
      className="mt-2 w-full border-2 border-dashed border-gray-300 rounded-lg py-2 text-sm text-gray-400 hover:border-blue-300 hover:text-blue-400 transition-colors"
    >
      + Add Task
    </button>
  )
}
