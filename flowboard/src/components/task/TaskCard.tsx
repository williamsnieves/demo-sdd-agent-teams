import { useUIStore } from '../../store/useUIStore'
import type { Task } from '../../types'

interface Props { task: Task }

export default function TaskCard({ task }: Props) {
  const openPanel = useUIStore((s) => s.openPanel)

  return (
    <div
      onClick={() => openPanel(task.id)}
      className="bg-white rounded-lg shadow-sm p-3 cursor-pointer hover:shadow-md transition-shadow"
    >
      <p className="text-sm text-gray-800">{task.title}</p>
    </div>
  )
}
