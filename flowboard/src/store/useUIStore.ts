import { create } from 'zustand'
import type { Priority } from '../types'

interface UIState {
  selectedTaskId: string | null
  filterPriorities: Set<Priority>
  filterText: string
  sortMode: 'position' | 'priority' | 'due-date'
  viewMode: 'kanban' | 'list'
  openPanel: (taskId: string) => void
  closePanel: () => void
  setFilterPriorities: (priorities: Set<Priority>) => void
  setFilterText: (text: string) => void
  clearFilters: () => void
  setSortMode: (mode: 'position' | 'priority' | 'due-date') => void
  setViewMode: (mode: 'kanban' | 'list') => void
  resetBoardUIState: () => void
}

export const useUIStore = create<UIState>((set) => ({
  selectedTaskId: null,
  filterPriorities: new Set<Priority>(),
  filterText: '',
  sortMode: 'position',
  viewMode: 'kanban',
  openPanel: (taskId) => set({ selectedTaskId: taskId }),
  closePanel: () => set({ selectedTaskId: null }),
  setFilterPriorities: (priorities) => set({ filterPriorities: priorities }),
  setFilterText: (text) => set({ filterText: text }),
  clearFilters: () => set({ filterPriorities: new Set<Priority>(), filterText: '' }),
  setSortMode: (mode) => set({ sortMode: mode }),
  setViewMode: (mode) => set({ viewMode: mode }),
  resetBoardUIState: () => set({
    filterPriorities: new Set<Priority>(),
    filterText: '',
    sortMode: 'position',
    viewMode: 'kanban',
  }),
}))
