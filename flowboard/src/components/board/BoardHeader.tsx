import type { Board } from '../../types'

interface Props { board: Board }

export default function BoardHeader({ board }: Props) {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white shrink-0">
      <div>
        <p className="text-xs text-gray-400 mb-1">Projects &gt; {board.name}</p>
        <h1 className="text-xl font-bold text-gray-900">{board.name}</h1>
      </div>
      <div className="flex gap-2">
        <button className="text-sm text-gray-500 border rounded-lg px-3 py-1 hover:bg-gray-50">Filter</button>
        <button className="text-sm text-gray-500 border rounded-lg px-3 py-1 hover:bg-gray-50">Sort</button>
        <button className="text-sm text-gray-500 border rounded-lg px-3 py-1 hover:bg-gray-50">Board View</button>
      </div>
    </div>
  )
}
