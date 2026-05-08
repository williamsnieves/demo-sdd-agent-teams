import { useBoardStore } from '../../store/useBoardStore'
import type { Board } from '../../types'
import { BOARD_COLORS } from '../../types'

interface Props { board: Board }

export default function BoardNavItem({ board }: Props) {
  const activeBoardId = useBoardStore((s) => s.activeBoardId)
  const setActiveBoard = useBoardStore((s) => s.setActiveBoard)
  const isActive = board.id === activeBoardId

  return (
    <li>
      <button
        onClick={() => setActiveBoard(board.id)}
        className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors ${
          isActive ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <span className={`w-2 h-2 rounded-full ${BOARD_COLORS[board.color]}`} />
        {board.name}
      </button>
    </li>
  )
}
