import { useBoardStore } from '../../store/useBoardStore'
import type { Column } from '../../types'

interface Props { column: Column }

export default function ColumnHeader({ column }: Props) {
  const taskCount = useBoardStore((s) => s.tasks.filter((t) => t.columnId === column.id).length)

  return (
    <div className="flex items-center justify-between mb-3">
      <span className="text-sm font-semibold text-gray-700">{column.name}</span>
      <span className="bg-gray-200 rounded-full px-2 text-sm text-gray-600">{taskCount}</span>
    </div>
  )
}
