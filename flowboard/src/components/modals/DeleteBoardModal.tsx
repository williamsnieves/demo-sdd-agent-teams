import { createPortal } from 'react-dom'
import { useBoardStore } from '../../store/useBoardStore'

interface Props {
  boardId: string
  boardName: string
  onClose: () => void
}

export default function DeleteBoardModal({ boardId, boardName, onClose }: Props) {
  const deleteBoard = useBoardStore((s) => s.deleteBoard)

  function handleDelete() {
    deleteBoard(boardId)
    onClose()
  }

  return createPortal(
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-2xl shadow-xl p-8 w-[480px]">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Delete "{boardName}"?</h2>
        <p className="text-sm text-gray-500 mb-6">
          This will permanently delete all tasks and cannot be undone.
        </p>
        <button
          onClick={handleDelete}
          className="bg-red-600 text-white rounded-lg w-full py-3 font-medium hover:bg-red-700 transition-colors mb-2"
        >
          Delete Board
        </button>
        <button
          type="button"
          onClick={onClose}
          className="w-full text-center text-sm text-gray-500 py-2 hover:text-gray-700 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>,
    document.body
  )
}
