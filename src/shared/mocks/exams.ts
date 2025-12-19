import type { Exam } from '@/shared/types'

export const examsMock: Exam[] = [
  {
    id: '1',
    subject: 'Математика',
    date: '2025-01-15',
    startTime: '09:00',
    endTime: '11:00',
    room: '101',
    teacher: 'Иванов И.И.',
    type: 'exam'
  },
  {
    id: '2',
    subject: 'Физика',
    date: '2025-01-17',
    startTime: '09:00',
    endTime: '10:30',
    room: '203',
    teacher: 'Петров П.П.',
    type: 'exam'
  },
  {
    id: '3',
    subject: 'История',
    date: '2025-01-20',
    startTime: '10:00',
    endTime: '11:30',
    room: '105',
    teacher: 'Сидорова С.С.',
    type: 'exam'
  },
  {
    id: '4',
    subject: 'Химия',
    date: '2025-01-22',
    startTime: '09:00',
    endTime: '10:30',
    room: '304',
    teacher: 'Смирнов А.А.',
    type: 'test'
  },
  {
    id: '5',
    subject: 'Английский язык',
    date: '2025-01-24',
    startTime: '11:00',
    endTime: '12:30',
    room: '108',
    teacher: 'Николаева Т.И.',
    type: 'exam'
  },
  {
    id: '6',
    subject: 'Литература',
    date: '2025-01-27',
    startTime: '09:00',
    endTime: '10:30',
    room: '107',
    teacher: 'Кузнецова Е.В.',
    type: 'control'
  }
]
