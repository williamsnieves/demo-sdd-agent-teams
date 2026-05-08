import { useState } from 'react'
import CreateBoardModal from '../modals/CreateBoardModal'

export default function EmptyHomeState() {
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-8">
      <h2 className="text-2xl font-bold text-gray-800">No boards yet</h2>
      <p className="text-gray-500">Create your first board to get started.</p>
      <button
        onClick={() => setShowModal(true)}
        className="bg-blue-600 text-white rounded-lg px-6 py-3 hover:bg-blue-700 transition-colors font-medium"
      >
        Create Board
      </button>
      {showModal && <CreateBoardModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
