import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useBoardStore } from '../../store/useBoardStore'
import { BOARD_COLORS, type BoardColor } from '../../types'

const COLORS: BoardColor[] = ['blue', 'dark', 'green', 'red', 'orange']

interface Props {
  onClose: () => void
}

export default function CreateBoardModal({ onClose }: Props) {
  const createBoard = useBoardStore((s) => s.createBoard)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [color, setColor] = useState<BoardColor>('blue')
  const [nameError, setNameError] = useState('')
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    nameRef.current?.focus()
  }, [])

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) {
      setNameError('Board name is required')
      return
    }
    createBoard(name.trim(), description.trim() || undefined, color)
    onClose()
  }

  return createPortal(
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-2xl shadow-xl p-8 w-[480px]">
        <h2 className="text-xl font-bold text-gray-900 mb-1">Create Board</h2>
        <p className="text-sm text-gray-500 mb-6">Set up a new board to organize your work.</p>

        <form onSubmit={handleSubmit} noValidate>
          {/* 7.3 — Board Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Board Name</label>
            <input
              ref={nameRef}
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                setNameError('')
              }}
              placeholder="e.g. Q4 Marketing Sprint"
              className="border rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-300"
              required
            />
            {nameError && (
              <p className="text-red-500 text-sm mt-1">{nameError}</p>
            )}
          </div>

          {/* 7.4 — Description */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this board about?"
              className="border rounded-lg px-4 py-2 w-full resize-none h-24 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>

          {/* 7.5 — Color swatches */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Board Style</label>
            <div className="flex gap-3">
              {COLORS.map((c) => (
                <div
                  key={c}
                  onClick={() => setColor(c)}
                  role="radio"
                  aria-checked={color === c}
                  aria-label={c}
                  className={`w-14 h-14 rounded-xl cursor-pointer ${BOARD_COLORS[c]} ${
                    color === c ? 'ring-2 ring-offset-2 ring-blue-500' : ''
                  }`}
                />
              ))}
            </div>
          </div>

          {/* 7.6 — Actions */}
          <button
            type="submit"
            className="bg-blue-600 text-white rounded-lg w-full py-3 font-medium hover:bg-blue-700 transition-colors"
          >
            Create Board
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full text-center text-sm text-gray-500 mt-3 hover:text-gray-700 transition-colors"
          >
            Cancel
          </button>
        </form>
      </div>
    </div>,
    document.body
  )
}
