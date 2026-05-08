import { useBoardStore } from '../../store/useBoardStore'
import TaskCard from './TaskCard'

interface Props { columnId: string }

export default function TaskList({ columnId }: Props) {
  const allTasks = useBoardStore((s) => s.tasks)
  const tasks = allTasks
    .filter((t) => t.columnId === columnId)
    .sort((a, b) => a.position - b.position)

  return (
    <div className="flex flex-col gap-2">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  )
}
