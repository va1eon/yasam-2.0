import { Link } from 'react-router-dom'
import { NotebookPen } from 'lucide-react'
import { useHomeworkQuery } from '@/shared/api/homework/useHomeworkQuery'
import { getDaysUntil, isOverdue } from '@/shared/utils/dateHelpers'

export const UpcomingHomework = () => {
  const { data: homeworks = [], isLoading } = useHomeworkQuery()
  
  const upcomingHomework = homeworks
    .filter(hw => !hw.completed)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5)

  const getDueDateLabel = (dueDate: string) => {
    const days = getDaysUntil(dueDate)
    
    if (isOverdue(dueDate)) {
      return <span className="text-red-600 font-semibold">Просрочено!</span>
    }
    if (days === 0) {
      return <span className="text-orange-600 font-semibold">Сегодня</span>
    }
    if (days === 1) {
      return <span className="text-yellow-600 font-semibold">Завтра</span>
    }
    return <span className="text-gray-600">Через {days} дн.</span>
  }

  return (
    <div className="bg-white border border-gray-300 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <NotebookPen className="w-5 h-5 text-primary" />
          Домашние задания
        </h2>
        <Link to="/homework" className="text-sm text-primary hover:underline">
          Все задания →
        </Link>
      </div>

      {isLoading ? (
        <p className="text-gray-500 text-center py-4">Загрузка...</p>
      ) : !upcomingHomework.length ? (
        <p className="text-gray-500 text-center py-4">Нет активных заданий 🎉</p>
      ) : (
        <ul className="space-y-2">
          {upcomingHomework.map((homework) => (
            <li
              key={homework.id}
              className="p-3 bg-gray-50 border border-gray-200 rounded-lg"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-medium">{homework.subject}</div>
                  <div className="text-sm text-gray-600">{homework.title}</div>
                </div>
                <div className="text-xs text-right">
                  {getDueDateLabel(homework.dueDate)}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
