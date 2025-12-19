import { supabase } from '@/shared/api/supabaseClient'
import type { DaySchedule, WeekDay } from '@/shared/types'

export const fetchSchedule = async (weekNumber: number = 1): Promise<DaySchedule[]> => {
  try {
    const { data, error } = await supabase
      .from('schedule')
      .select(`
        id,
        subject_name,
        teacher_name,
        day_of_week,
        start_time,
        end_time,
        room,
        week_number
      `)
      .eq('week_number', weekNumber)
      .order('day_of_week', { ascending: true })
      .order('start_time', { ascending: true })

    if (error) {
      console.error('Error fetching schedule:', error)
      throw error
    }

    // Группируем уроки по дням недели
    const scheduleByDay: Record<number, DaySchedule> = {}

    const dayNames: Record<number, WeekDay> = {
      1: 'Понедельник',
      2: 'Вторник',
      3: 'Среда',
      4: 'Четверг',
      5: 'Пятница'
    }

    // Инициализируем все дни
    for (let day = 1; day <= 5; day++) {
      scheduleByDay[day] = {
        day: dayNames[day],
        lessons: []
      }
    }

    // Заполняем уроками
    (data || []).forEach(lesson => {
      const daySchedule = scheduleByDay[lesson.day_of_week]
      if (daySchedule) {
        daySchedule.lessons.push({
          id: lesson.id,
          subject: lesson.subject_name,
          teacher: lesson.teacher_name,
          startTime: lesson.start_time.slice(0, 5),
          endTime: lesson.end_time.slice(0, 5),
          time: `${lesson.start_time.slice(0, 5)} - ${lesson.end_time.slice(0, 5)}`,
          room: lesson.room
        })
      }
    })

    // Преобразуем в массив
    return Object.values(scheduleByDay)
  } catch (err) {
    console.error('Failed to fetch schedule:', err)
    throw err
  }
}
