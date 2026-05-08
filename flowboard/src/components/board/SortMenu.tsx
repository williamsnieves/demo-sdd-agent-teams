import { useEffect, useRef } from 'react'
import { useUIStore } from '../../store/useUIStore'

interface Props { onClose: () => void }

type SortMode = 'position' | 'priority' | 'due-date'

const OPTIONS: { label: string; value: SortMode }[] = [
  { label: 'Position', value: 'position' },
  { label: 'Priority', value: 'priority' },
  { label: 'Due Date', value: 'due-date' },
]

export default function SortMenu({ onClose }: Props) {
  const sortMode = useUIStore((s) => s.sortMode)
  const setSortMode = useUIStore((s) => s.setSortMode)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  return (
    <div ref={ref} className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-2 z-10 w-40">
      {OPTIONS.map(({ label, value }) => (
        <button
          key={value}
          onClick={() => setSortMode(value)}
          aria-pressed={sortMode === value}
          className={`w-full text-left text-sm px-3 py-2 rounded hover:bg-gray-50 ${sortMode === value ? 'font-bold ring-2 ring-blue-400' : ''}`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
