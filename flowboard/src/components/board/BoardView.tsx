import { useEffect } from 'react'
import { useBoardStore } from '../../store/useBoardStore'
import { useUIStore } from '../../store/useUIStore'
import BoardHeader from './BoardHeader'
import ColumnList from './ColumnList'
import ListView from './ListView'

export default function BoardView() {
  const activeBoardId = useBoardStore((s) => s.activeBoardId)
  const boards = useBoardStore((s) => s.boards)
  const columns = useBoardStore((s) => s.columns)

  const viewMode = useUIStore((s) => s.viewMode)
  const resetBoardUIState = useUIStore((s) => s.resetBoardUIState)

  useEffect(() => {
    resetBoardUIState()
  }, [activeBoardId])

  if (!activeBoardId) return null

  const board = boards.find((b) => b.id === activeBoardId)
  if (!board) return null

  const boardColumns = columns.filter((c) => c.boardId === activeBoardId)

  return (
    <div className="flex flex-col h-full">
      <BoardHeader board={board} />
      {viewMode === 'list' ? <ListView /> : <ColumnList columns={boardColumns} />}
    </div>
  )
}
