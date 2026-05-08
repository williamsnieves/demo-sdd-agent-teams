import { useRef, useState } from 'react'
import { useBoardStore } from '../../store/useBoardStore'

interface Props { columnId: string }

export default function AddTaskButton({ columnId }: Props) {
  const createTask = useBoardStore((s) => s.createTask)
  const [adding, setAdding] = useState(false)
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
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
    createTask(columnId, title.trim())
    setTitle('')
    setAdding(false)
    setError('')
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault()
      submit()
    }
  }

  function handleBlur() {
    if (title.trim()) {
      submit()
    } else {
      setAdding(false)
      setError('')
    }
  }

  if (adding) {
    return (
      <div className="mt-2">
        <input
          ref={inputRef}
          type="text"
          value={title}
          onChange={(e) => { setTitle(e.target.value); setError('') }}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          placeholder="Task title…"
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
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
