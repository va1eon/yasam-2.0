import { create } from 'zustand'

type ExamType = 'all' | 'exam' | 'test' | 'control'

type ExamsUIState = {
  filter: ExamType
  setFilter: (filter: ExamType) => void
}

export const useExamsUIStore = create<ExamsUIState>(set => ({
  filter: 'all',
  setFilter: filter => set({ filter })
}))
