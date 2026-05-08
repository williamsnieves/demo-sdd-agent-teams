import { useBoardStore } from '../../store/useBoardStore'
import BoardView from '../board/BoardView'
import EmptyHomeState from './EmptyHomeState'

export default function MainContent() {
  const activeBoardId = useBoardStore((s) => s.activeBoardId)

  return (
    <main className="flex-1 overflow-hidden">
      {activeBoardId ? <BoardView /> : <EmptyHomeState />}
    </main>
  )
}
