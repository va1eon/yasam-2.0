import { create } from 'zustand'

type HomeworkUIState = {
  showCompleted: boolean
  toggleShowCompleted: () => void
}

export const useHomeworkUIStore = create<HomeworkUIState>(set => ({
  showCompleted: true,
  toggleShowCompleted: () => set(state => ({showCompleted: !state.showCompleted}))
}))