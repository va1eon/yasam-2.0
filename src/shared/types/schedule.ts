export type WeekDay =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Понедельник'
  | 'Вторник'
  | 'Среда'
  | 'Четверг'
  | 'Пятница'

export type Lesson = {
  id: string,
  subject: string,
  teacher: string,
  startTime?: string,
  endTime?: string,
  time?: string,
  room: string,
}

export type DaySchedule = {
  day: WeekDay,
  lessons: Lesson[]
}