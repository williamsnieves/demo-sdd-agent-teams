import { useBoardStore } from '../../store/useBoardStore'
import BoardHeader from './BoardHeader'
import ColumnList from './ColumnList'

export default function BoardView() {
  const activeBoardId = useBoardStore((s) => s.activeBoardId)
  const boards = useBoardStore((s) => s.boards)
  const columns = useBoardStore((s) => s.columns)

  if (!activeBoardId) return null

  const board = boards.find((b) => b.id === activeBoardId)
  if (!board) return null

  const boardColumns = columns.filter((c) => c.boardId === activeBoardId)

  return (
    <div className="flex flex-col h-full">
      <BoardHeader board={board} />
      <ColumnList columns={boardColumns} />
    </div>
  )
}
