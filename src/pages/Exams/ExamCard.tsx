import type { Exam } from '@/shared/types'
import { Calendar, Clock, MapPin, User, AlertCircle } from 'lucide-react'
import { formatDate } from '@/shared/utils/dateHelpers'

type ExamCardProps = {
  exam: Exam
}

const examTypeColors = {
  exam: 'bg-red-100 text-red-800 border-red-300',
  test: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  control: 'bg-blue-100 text-blue-800 border-blue-300'
}

const examTypeLabels = {
  exam: 'Экзамен',
  test: 'Тест',
  control: 'Контрольная'
}

export const ExamCard = ({ exam }: ExamCardProps) => {
  const examType = exam.type || 'exam'
  const isUpcoming = new Date(exam.date) > new Date()
  const daysUntil = Math.ceil((new Date(exam.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold text-gray-800">
              {exam.subject}
            </h3>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${examTypeColors[examType]}`}>
              {examTypeLabels[examType]}
            </span>
          </div>
          
          {isUpcoming && daysUntil <= 7 && (
            <div className="flex items-center gap-2 text-orange-600 text-sm mb-2">
              <AlertCircle size={16} />
              <span className="font-medium">
                {daysUntil === 0 ? 'Сегодня!' : daysUntil === 1 ? 'Завтра!' : `Через ${daysUntil} дн.`}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="flex items-center gap-2 text-gray-700">
          <Calendar size={18} className="text-gray-500" />
          <span>{formatDate(exam.date)}</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-700">
          <Clock size={18} className="text-gray-500" />
          <span>{exam.startTime} - {exam.endTime}</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-700">
          <MapPin size={18} className="text-gray-500" />
          <span>Кабинет {exam.room}</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-700">
          <User size={18} className="text-gray-500" />
          <span>{exam.teacher}</span>
        </div>
      </div>
    </div>
  )
}
