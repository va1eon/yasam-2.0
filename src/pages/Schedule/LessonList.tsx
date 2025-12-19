import type { Lesson } from '@/shared/types'
import { User, MapPin, BookOpen } from 'lucide-react'

type LessonListProps = {
  lessons: Lesson[]
}

const getLessonColor = (index: number): string => {
  const colors = [
    'bg-blue-50 border-blue-400',
    'bg-purple-50 border-purple-400',
    'bg-green-50 border-green-400',
    'bg-orange-50 border-orange-400',
    'bg-pink-50 border-pink-400',
    'bg-cyan-50 border-cyan-400',
    'bg-yellow-50 border-yellow-400',
  ]
  return colors[index % colors.length]
}

const getTimePosition = (timeStr?: string): number => {
  if (!timeStr) return 0
  const [hours, minutes] = timeStr.split(':').map(Number)
  const totalMinutes = hours * 60 + minutes
  // Учебный день начинается в 8:30
  const startOfDay = 8.5 * 60
  return totalMinutes - startOfDay
}

const getLessonDuration = (startTime?: string, endTime?: string): number => {
  if (!startTime || !endTime) return 45 // длительность урока по умолчанию
  const start = getTimePosition(startTime)
  const end = getTimePosition(endTime)
  return end - start
}

export const LessonList = ({ lessons }: LessonListProps) => {
  if (!lessons.length) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-xl">📅 Занятий нет</p>
      </div>
    )
  }

  const sortedLessons = [...lessons].sort((a, b) => {
    const timeA = a.startTime || a.time || ''
    const timeB = b.startTime || b.time || ''
    return timeA.localeCompare(timeB)
  })

  return (
    <div className="space-y-4">
      <div className="relative">
        {sortedLessons.map((lesson, index) => {
          const { id, subject, startTime, endTime, time, teacher, room } = lesson
          const displayStartTime = startTime || time
          const displayEndTime = endTime || ''
          const duration = getLessonDuration(displayStartTime, displayEndTime)
          const color = getLessonColor(index)

          return (
            <div
              key={id}
              className={`relative mb-4 animate-in slide-in-from-left duration-200`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Линия связи между уроками */}
              {index < sortedLessons.length - 1 && (
                <div className="absolute left-8 top-full h-4 w-0.5 bg-gray-300" />
              )}

              <div
                className={`flex gap-4 p-4 border-2 rounded-xl shadow-md hover:shadow-xl transition-all duration-200 hover:scale-[1.01] ${color}`}>

                {/* Номер урока */}
                <div className="flex items-center justify-center">
                  <div
                    className="w-12 h-12 rounded-full bg-primary text-white font-bold text-xl flex items-center justify-center shadow-md">
                    {index + 1}
                  </div>
                </div>

                {/* Временная метка слева */}
                <div className="flex flex-col items-center justify-center min-w-16 bg-white rounded-lg py-2 px-10 shadow-sm">
                  <div className="text-2xl font-bold text-primary">{displayStartTime}</div>
                  {displayEndTime && (
                    <div className="text-s text-gray-500 mt-1">{displayEndTime}</div>
                  )}
                  <div className="text-s font-medium text-gray-600 mt-1">{duration} мин</div>
                </div>

                {/* Основная информация */}
                <div className="grid gap-4">
                  {/* Предмет */}
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-primary flex-shrink-0" />
                    <h3 className="text-xl font-bold text-gray-800">{subject}</h3>
                  </div>

                  {/* Учитель */}
                  <div className="flex items-center gap-2 text-gray-700">
                    <User className="w-6 h-6 text-gray-500 flex-shrink-0" />
                    <span className="font-medium">{teacher}</span>
                  </div>
                  {/* Кабинет */}
                  <div className="flex items-center gap-2 text-gray-700">
                    <MapPin className="w-6 h-6 text-gray-500 flex-shrink-0" />
                    <span className="font-medium">Кабинет {room}</span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Статистика внизу */}
      <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-sm text-gray-600">Уроков</div>
            <div className="text-2xl font-bold text-primary">{sortedLessons.length}</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Начало</div>
            <div className="text-2xl font-bold text-primary">
              {sortedLessons[0]?.startTime || sortedLessons[0]?.time || '-'}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Конец</div>
            <div className="text-2xl font-bold text-primary">
              {sortedLessons[sortedLessons.length - 1]?.endTime || '-'}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Минут</div>
            <div className="text-2xl font-bold text-primary">
              {sortedLessons.reduce((sum, l) => sum + getLessonDuration(l.startTime, l.endTime) + 10, 0) - 10}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}