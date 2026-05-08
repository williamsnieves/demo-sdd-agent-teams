import { useState } from 'react'
import { useUIStore } from '../../store/useUIStore'
import type { Task } from '../../types'
import { PRIORITY_STYLES } from '../../types'

interface Props { task: Task }

export default function TaskCard({ task }: Props) {
  const openPanel = useUIStore((s) => s.openPanel)
  const [isDragging, setIsDragging] = useState(false)

  function handleDragStart(event: React.DragEvent<HTMLDivElement>) {
    event.dataTransfer.setData('text/plain', task.id)
    event.dataTransfer.effectAllowed = 'move'
    setIsDragging(true)
  }

  function handleDragEnd() {
    setIsDragging(false)
  }

  return (
    <div
      draggable={true}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={() => openPanel(task.id)}
      className={`bg-white rounded-lg shadow-sm p-3 cursor-pointer hover:shadow-md transition-shadow${isDragging ? ' opacity-50' : ''}`}
    >
      <p className="text-sm text-gray-800">{task.title}</p>
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${PRIORITY_STYLES[task.priority]}`}>
        {task.priority}
      </span>
      {task.dueDate && (
        <p className="text-xs text-gray-400 mt-1">{task.dueDate}</p>
      )}
    </div>
  )
}
