import { useQuery } from '@tanstack/react-query'
import { useScheduleStore } from '@/shared/store'
import { DayTabs } from './DayTabs'
import { LessonList } from './LessonList'
import { WeekSelector } from './WeekSelector'
import { TitlePage } from '@/components/TitlePage'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { ErrorMessage } from '@/components/ErrorMessage'
import { fetchSchedule } from '@/shared/api/schedule/scheduleApi'
import type { WeekDay } from '@/shared/types'

const dayMapping: Record<WeekDay, number> = {
  'Понедельник': 0,
  'Вторник': 1,
  'Среда': 2,
  'Четверг': 3,
  'Пятница': 4,
  'Monday': 0,
  'Tuesday': 1,
  'Wednesday': 2,
  'Thursday': 3,
  'Friday': 4
}

export const SchedulePage = () => {
  const {selectedDay, selectedWeek} = useScheduleStore()

  const { data: schedule, isLoading, error } = useQuery({
    queryKey: ['schedule', selectedWeek],
    queryFn: () => fetchSchedule(selectedWeek)
  })

  if (isLoading) return <LoadingSpinner />
  if (error) return <ErrorMessage message="Не удалось загрузить расписание" />

  const dayIndex = selectedDay ? dayMapping[selectedDay] ?? 0 : 0
  const daySchedule = schedule?.[dayIndex]

  return (
    <>
      <TitlePage title="Расписание занятий"/>
      <WeekSelector />
      <DayTabs />
      <LessonList lessons={daySchedule?.lessons ?? []} />
    </>
  )
}
