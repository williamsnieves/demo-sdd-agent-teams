import { useState, useRef } from 'react'
import type { Column as ColumnType } from '../../types'
import ColumnHeader from './ColumnHeader'
import TaskList from '../task/TaskList'
import AddTaskButton from '../task/AddTaskButton'
import { useBoardStore } from '../../store/useBoardStore'

interface Props { column: ColumnType }

export default function Column({ column }: Props) {
  const [isDragOver, setIsDragOver] = useState(false)
  const dragDepth = useRef(0)
  const tasks = useBoardStore((s) => s.tasks)
  const moveTask = useBoardStore((s) => s.moveTask)

  function handleDragOver(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }

  function handleDragEnter(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault()
    dragDepth.current += 1
    if (dragDepth.current === 1) {
      setIsDragOver(true)
    }
  }

  function handleDragLeave(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault()
    dragDepth.current -= 1
    if (dragDepth.current === 0) {
      setIsDragOver(false)
    }
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault()
    const taskId = event.dataTransfer.getData('text/plain')
    dragDepth.current = 0
    setIsDragOver(false)

    if (!taskId) return

    const task = tasks.find((t) => t.id === taskId)
    if (!task || task.columnId === column.id) return

    moveTask(taskId, column.id)
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`rounded-xl flex flex-col w-72 min-h-64 p-3 shrink-0 ${isDragOver ? 'ring-2 ring-blue-400 bg-blue-50' : 'bg-gray-100'}`}
    >
      <ColumnHeader column={column} />
      <TaskList columnId={column.id} />
      <AddTaskButton columnId={column.id} />
    </div>
  )
}
