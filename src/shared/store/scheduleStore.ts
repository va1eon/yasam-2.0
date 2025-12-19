import { create } from 'zustand'
import type { WeekDay } from '../types'

type ScheduleState = {
  selectedDay: WeekDay
  selectedWeek: number
  setDay: (day: WeekDay) => void
  setWeek: (week: number) => void
}

export const useScheduleStore = create<ScheduleState>(set => ({
  selectedDay: 'Monday',
  selectedWeek: 1,
  setDay: day => set({selectedDay: day}),
  setWeek: week => set({selectedWeek: week}),
}))
