import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Calendar } from 'lucide-react'
import { useScheduleStore } from '@/shared/store'
import { fetchSchedule } from '@/shared/api/schedule/scheduleApi'
import type { Lesson, WeekDay } from '@/shared/types'

// Получение текущего дня недели
const getCurrentWeekDay = (): WeekDay => {
  const dayIndex = new Date().getDay()
  const days: WeekDay[] = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница']

  // Воскресенье (0) и Суббота (6) - нет занятий
  if (dayIndex === 0 || dayIndex === 6) {
    return 'Понедельник'// По умолчанию показываем понедельник
  }

  return days[dayIndex - 1] // dayIndex: 1=Пн, 2=Вт, ..., 5=Пт
}

export const TodaySchedule = () => {
  const { selectedWeek } = useScheduleStore()
  const today = getCurrentWeekDay()

  const { data: schedule, isLoading } = useQuery({
    queryKey: ['schedule', selectedWeek],
    queryFn: () => fetchSchedule(selectedWeek)
  })

  // Найти расписание на сегодня
  const todaySchedule = schedule?.find(day => day.day === today)
  const lessons = todaySchedule?.lessons ?? []

  return (
    <div className="bg-white border border-gray-300 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          Расписание на сегодня
        </h2>
        <Link to="/schedule" className="text-sm text-primary hover:underline">
          Полное расписание →
        </Link>
      </div>

      {isLoading ? (
        <p className="text-gray-500 text-center py-8">Загрузка...</p>
      ) : !lessons.length ? (
        <p className="text-gray-500 text-center py-8">Сегодня занятий нет 🎉</p>
      ) : (
        <ul className="space-y-3">
          {lessons.map((lesson: Lesson) => (
            <li
              key={lesson.id}
              className="p-3 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{lesson.subject}</h3>
                  <p className="text-sm text-gray-600">{lesson.teacher}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-primary">
                    {lesson.time || `${lesson.startTime} - ${lesson.endTime}`}
                  </div>
                  <div className="text-xs text-gray-500">{lesson.room}</div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
