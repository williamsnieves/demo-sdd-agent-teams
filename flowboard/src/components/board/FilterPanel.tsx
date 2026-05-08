import { useEffect, useRef } from 'react'
import { useUIStore } from '../../store/useUIStore'
import type { Priority } from '../../types'

interface Props { onClose: () => void }

const PRIORITIES: Priority[] = ['high', 'medium', 'low']

export default function FilterPanel({ onClose }: Props) {
  const filterPriorities = useUIStore((s) => s.filterPriorities)
  const filterText = useUIStore((s) => s.filterText)
  const setFilterPriorities = useUIStore((s) => s.setFilterPriorities)
  const setFilterText = useUIStore((s) => s.setFilterText)
  const clearFilters = useUIStore((s) => s.clearFilters)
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

  function togglePriority(priority: Priority) {
    const next = new Set(filterPriorities)
    if (next.has(priority)) {
      next.delete(priority)
    } else {
      next.add(priority)
    }
    setFilterPriorities(next)
  }

  return (
    <div ref={ref} className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-10 w-56">
      <div className="flex flex-col gap-2 mb-3">
        {PRIORITIES.map((p) => (
          <label key={p} className="flex items-center gap-2 text-sm capitalize cursor-pointer">
            <input
              type="checkbox"
              checked={filterPriorities.has(p)}
              onChange={() => togglePriority(p)}
            />
            {p}
          </label>
        ))}
      </div>
      <input
        type="text"
        value={filterText}
        onChange={(e) => setFilterText(e.target.value)}
        placeholder="Search tasks..."
        className="w-full border border-gray-200 rounded px-2 py-1 text-sm mb-3"
      />
      <button
        onClick={clearFilters}
        className="text-sm text-gray-500 hover:text-gray-700"
      >
        Clear filters
      </button>
    </div>
  )
}
