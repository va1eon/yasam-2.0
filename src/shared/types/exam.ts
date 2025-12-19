export type Exam = {
  id: string
  subject: string
  date: string
  startTime: string
  endTime: string
  room: string
  teacher: string
  type?: 'exam' | 'test' | 'control'
}
