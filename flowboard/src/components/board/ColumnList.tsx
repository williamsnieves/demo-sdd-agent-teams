import type { Column } from '../../types'
import ColumnComponent from './Column'

interface Props { columns: Column[] }

export default function ColumnList({ columns }: Props) {
  const sorted = [...columns].sort((a, b) => a.position - b.position)
  return (
    <div className="flex gap-4 overflow-x-auto p-4 flex-1">
      {sorted.map((col) => (
        <ColumnComponent key={col.id} column={col} />
      ))}
    </div>
  )
}
