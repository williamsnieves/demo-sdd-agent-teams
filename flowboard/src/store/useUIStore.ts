import { create } from 'zustand'

interface UIState {
  selectedTaskId: string | null
  openPanel: (taskId: string) => void
  closePanel: () => void
}

export const useUIStore = create<UIState>((set) => ({
  selectedTaskId: null,
  openPanel: (taskId) => set({ selectedTaskId: taskId }),
  closePanel: () => set({ selectedTaskId: null }),
}))
