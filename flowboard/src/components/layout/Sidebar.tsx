import { useState } from 'react'
import BoardNavList from '../sidebar/BoardNavList'
import CreateBoardModal from '../modals/CreateBoardModal'

export default function Sidebar() {
  const [showModal, setShowModal] = useState(false)

  return (
    <aside className="w-56 min-h-screen bg-white border-r border-gray-200 flex flex-col shrink-0">
      {/* 6.1 — Logo/wordmark */}
      <div className="p-4 border-b border-gray-200">
        <div className="text-blue-600 font-bold text-lg">FlowBoard</div>
        <div className="text-gray-400 text-xs tracking-widest uppercase">High Performance</div>
      </div>

      {/* 6.4 — Projects section + nav list */}
      <div className="flex-1 overflow-y-auto p-3">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 mb-2">
          Projects
        </p>
        <BoardNavList />
      </div>

      {/* 6.5 — Create Board button */}
      <div className="px-3 pb-2">
        <button
          onClick={() => setShowModal(true)}
          className="w-full text-sm text-blue-600 hover:bg-blue-50 rounded-lg px-3 py-2 text-left transition-colors"
        >
          + Create Board
        </button>
      </div>

      {/* 6.6 — Footer nav (non-functional placeholder) */}
      <div className="p-4 border-t border-gray-200 mt-auto">
        <div className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer hover:text-gray-700">
          <span className="w-7 h-7 rounded-full bg-gray-300 flex items-center justify-center text-xs">
            A
          </span>
          <span>Alex Rivera</span>
        </div>
        <div className="mt-2 text-xs text-gray-400 space-y-1">
          <div className="cursor-pointer hover:text-gray-600">Help</div>
          <div className="cursor-pointer hover:text-gray-600">Sign Out</div>
        </div>
      </div>

      {/* 6.5 — Modal (rendered at sidebar root to avoid layout clipping) */}
      {showModal && <CreateBoardModal onClose={() => setShowModal(false)} />}
    </aside>
  )
}
