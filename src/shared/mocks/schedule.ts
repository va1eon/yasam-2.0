import type { DaySchedule } from '@/shared/types'

type WeekSchedule = {
  week: number
  days: DaySchedule[]
}

export const scheduleMock: WeekSchedule[] = [
  {
    week: 1,
    days: [
      {
        day: 'Monday',
        lessons: [
          {
            id: '1',
            subject: 'Математика',
            teacher: 'Иванов И.И.',
            startTime: '08:30',
            endTime: '09:15',
            room: '101',
          },
          {
            id: '2',
            subject: 'Физика',
            teacher: 'Петров П.П.',
            startTime: '09:25',
            endTime: '10:10',
            room: '203',
          },
          {
            id: '3',
            subject: 'История',
            teacher: 'Сидорова С.С.',
            startTime: '10:30',
            endTime: '11:15',
            room: '105',
          },
        ],
      },
      {
        day: 'Tuesday',
        lessons: [
          {
            id: '4',
            subject: 'Литература',
            teacher: 'Кузнецова Е.В.',
            startTime: '08:30',
            endTime: '09:15',
            room: '107',
          },
          {
            id: '5',
            subject: 'Химия',
            teacher: 'Смирнов А.А.',
            startTime: '09:25',
            endTime: '10:10',
            room: '304',
          },
        ],
      },
      {
        day: 'Wednesday',
        lessons: [
          {
            id: '6',
            subject: 'Биология',
            teacher: 'Васильева М.К.',
            startTime: '08:30',
            endTime: '09:15',
            room: '205',
          },
          {
            id: '7',
            subject: 'Английский язык',
            teacher: 'Николаева Т.И.',
            startTime: '09:25',
            endTime: '10:10',
            room: '108',
          },
        ],
      },
      {
        day: 'Thursday',
        lessons: [
          {
            id: '8',
            subject: 'Информатика',
            teacher: 'Алексеев Д.С.',
            startTime: '08:30',
            endTime: '09:15',
            room: '401',
          },
        ],
      },
      {
        day: 'Friday',
        lessons: [
          {
            id: '9',
            subject: 'Физкультура',
            teacher: 'Григорьев В.В.',
            startTime: '08:30',
            endTime: '09:15',
            room: 'Спортзал',
          },
          {
            id: '10',
            subject: 'География',
            teacher: 'Орлова Л.М.',
            startTime: '09:25',
            endTime: '10:10',
            room: '102',
          },
        ],
      },
    ],
  },
  {
    week: 2,
    days: [
      {
        day: 'Monday',
        lessons: [
          {
            id: '11',
            subject: 'Математика',
            teacher: 'Иванов И.И.',
            startTime: '08:30',
            endTime: '09:15',
            room: '101',
          },
          {
            id: '12',
            subject: 'Физика',
            teacher: 'Петров П.П.',
            startTime: '09:25',
            endTime: '10:10',
            room: '203',
          },
        ],
      },
      {
        day: 'Tuesday',
        lessons: [],
      },
      {
        day: 'Wednesday',
        lessons: [
          {
            id: '13',
            subject: 'История',
            teacher: 'Сидорова С.С.',
            startTime: '08:30',
            endTime: '09:15',
            room: '105',
          },
        ],
      },
      {
        day: 'Thursday',
        lessons: [
          {
            id: '14',
            subject: 'Химия',
            teacher: 'Смирнов А.А.',
            startTime: '09:25',
            endTime: '10:10',
            room: '304',
          },
          {
            id: '15',
            subject: 'Английский язык',
            teacher: 'Николаева Т.И.',
            startTime: '10:30',
            endTime: '11:15',
            room: '108',
          },
        ],
      },
      {
        day: 'Friday',
        lessons: [],
      },
    ],
  },
]