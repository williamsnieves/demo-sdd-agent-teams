import { useBoardStore } from '../../store/useBoardStore'
import BoardNavItem from './BoardNavItem'

export default function BoardNavList() {
  const boards = useBoardStore((s) => s.boards)
  return (
    <ul className="space-y-1">
      {boards.map((board) => (
        <BoardNavItem key={board.id} board={board} />
      ))}
    </ul>
  )
}
