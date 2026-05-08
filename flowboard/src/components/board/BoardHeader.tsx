import { useRef, useState } from 'react'
import { useBoardStore } from '../../store/useBoardStore'
import { useUIStore } from '../../store/useUIStore'
import type { Board } from '../../types'
import DeleteBoardModal from '../modals/DeleteBoardModal'
import FilterPanel from './FilterPanel'
import SortMenu from './SortMenu'

interface Props { board: Board }

export default function BoardHeader({ board }: Props) {
  const renameBoard = useBoardStore((s) => s.renameBoard)

  const filterPriorities = useUIStore((s) => s.filterPriorities)
  const filterText = useUIStore((s) => s.filterText)
  const sortMode = useUIStore((s) => s.sortMode)
  const viewMode = useUIStore((s) => s.viewMode)
  const setViewMode = useUIStore((s) => s.setViewMode)

  const [isEditing, setIsEditing] = useState(false)
  const [draftName, setDraftName] = useState(board.name)
  const [nameError, setNameError] = useState('')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showFilter, setShowFilter] = useState(false)
  const [showSort, setShowSort] = useState(false)

  const isFilterActive = filterPriorities.size > 0 || filterText !== ''
  const isSortActive = sortMode !== 'position'

  // Prevents blur from committing after Escape is pressed
  const cancelledRef = useRef(false)

  function startEditing() {
    cancelledRef.current = false
    setDraftName(board.name)
    setNameError('')
    setIsEditing(true)
  }

  function commitRename() {
    if (!draftName.trim()) {
      setNameError('Board name is required')
      return
    }
    renameBoard(board.id, draftName.trim())
    setIsEditing(false)
    setNameError('')
  }

  function cancelEditing() {
    cancelledRef.current = true
    setIsEditing(false)
    setNameError('')
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault()
      commitRename()
    } else if (e.key === 'Escape') {
      cancelEditing()
    }
  }

  function handleBlur() {
    if (cancelledRef.current) {
      cancelledRef.current = false
      return
    }
    commitRename()
  }

  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white shrink-0">
      <div>
        <p className="text-xs text-gray-400 mb-1">Projects &gt; {board.name}</p>
        <div className="flex items-center gap-2">
          {isEditing ? (
            <div>
              <input
                type="text"
                value={draftName}
                onChange={(e) => { setDraftName(e.target.value); setNameError('') }}
                onKeyDown={handleKeyDown}
                onBlur={handleBlur}
                autoFocus
                className="text-xl font-bold text-gray-900 border-b border-gray-400 outline-none focus:border-blue-500"
              />
              {nameError && (
                <p className="text-red-500 text-sm mt-1">{nameError}</p>
              )}
            </div>
          ) : (
            <h1 className="text-xl font-bold text-gray-900">{board.name}</h1>
          )}
          <button
            onClick={startEditing}
            aria-label="Edit board name"
            className="text-gray-400 hover:text-gray-600 p-1"
          >
            ✏️
          </button>
        </div>
      </div>

      <div className="flex gap-2">
        <div className="relative">
          <button
            onClick={() => { setShowFilter((v) => !v); setShowSort(false) }}
            className={`text-sm text-gray-500 border rounded-lg px-3 py-1 hover:bg-gray-50 ${isFilterActive ? 'ring-2 ring-blue-400' : ''}`}
          >
            Filter
          </button>
          {showFilter && <FilterPanel onClose={() => setShowFilter(false)} />}
        </div>
        <div className="relative">
          <button
            onClick={() => { setShowSort((v) => !v); setShowFilter(false) }}
            className={`text-sm text-gray-500 border rounded-lg px-3 py-1 hover:bg-gray-50 ${isSortActive ? 'ring-2 ring-blue-400' : ''}`}
          >
            Sort
          </button>
          {showSort && <SortMenu onClose={() => setShowSort(false)} />}
        </div>
        <button
          onClick={() => setViewMode(viewMode === 'kanban' ? 'list' : 'kanban')}
          className={`text-sm text-gray-500 border rounded-lg px-3 py-1 hover:bg-gray-50 ${viewMode === 'list' ? 'ring-2 ring-blue-400' : ''}`}
        >
          {viewMode === 'list' ? 'Board View' : 'List View'}
        </button>
        <button
          onClick={() => setShowDeleteModal(true)}
          className="text-sm text-red-500 border border-red-200 rounded-lg px-3 py-1 hover:bg-red-50"
        >
          Delete Board
        </button>
      </div>

      {showDeleteModal && (
        <DeleteBoardModal
          boardId={board.id}
          boardName={board.name}
          onClose={() => setShowDeleteModal(false)}
        />
      )}
    </div>
  )
}
