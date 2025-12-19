import { create } from 'zustand'
import type { Quarter } from '../types'

type GradesUIState = {
  selectedQuarter: Quarter
  setQuarter: (quarter: Quarter) => void
}

export const useGradesUIStore = create<GradesUIState>(set => ({
  selectedQuarter: 1,
  setQuarter: quarter => set({ selectedQuarter: quarter })
}))
