import type { Column as ColumnType } from '../../types'
import ColumnHeader from './ColumnHeader'
import TaskList from '../task/TaskList'
import AddTaskButton from '../task/AddTaskButton'

interface Props { column: ColumnType }

export default function Column({ column }: Props) {
  return (
    <div className="bg-gray-100 rounded-xl flex flex-col w-72 min-h-64 p-3 shrink-0">
      <ColumnHeader column={column} />
      <TaskList columnId={column.id} />
      <AddTaskButton columnId={column.id} />
    </div>
  )
}
