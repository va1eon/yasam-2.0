import { useHomeworkUIStore } from '@/shared/store'
import type { Homework } from '@/shared/types'
import { Calendar, Clock, CheckCircle2, Circle, AlertCircle } from 'lucide-react'
import { useMemo } from 'react'
import { useToggleHomeworkMutation } from '@/shared/api/homework/useToggleHomeworkMutation'

type HomeworkListProps = {
  homeworks: Homework[]
}

const getDaysUntilDue = (dueDate: string): number => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(dueDate)
  due.setHours(0, 0, 0, 0)
  const diffTime = due.getTime() - today.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

const getPriorityInfo = (dueDate: string, completed: boolean) => {
  if (completed) {
    return {
      level: 'completed',
      color: 'bg-gray-100 border-gray-300 text-gray-600',
      badge: 'bg-gray-500',
      label: 'Выполнено',
      icon: CheckCircle2
    }
  }

  const daysLeft = getDaysUntilDue(dueDate)
  
  if (daysLeft < 0) {
    return {
      level: 'overdue',
      color: 'bg-red-50 border-red-400 text-red-900',
      badge: 'bg-red-500',
      label: 'Просрочено',
      icon: AlertCircle,
      daysLeft
    }
  }
  
  if (daysLeft === 0) {
    return {
      level: 'today',
      color: 'bg-orange-50 border-orange-400 text-orange-900',
      badge: 'bg-orange-500',
      label: 'Сегодня',
      icon: AlertCircle,
      daysLeft
    }
  }
  
  if (daysLeft <= 2) {
    return {
      level: 'urgent',
      color: 'bg-yellow-50 border-yellow-400 text-yellow-900',
      badge: 'bg-yellow-500',
      label: `${daysLeft} дн.`,
      icon: Clock,
      daysLeft
    }
  }
  
  return {
    level: 'normal',
    color: 'bg-blue-50 border-blue-400 text-blue-900',
    badge: 'bg-blue-500',
    label: `${daysLeft} дн.`,
    icon: Calendar,
    daysLeft
  }
}

const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('ru-RU', { 
    day: 'numeric', 
    month: 'long',
    weekday: 'short'
  })
}

export const HomeworkList = (props: HomeworkListProps) => {
  const {homeworks} = props

  const showCompleted = useHomeworkUIStore(state => state.showCompleted)
  const toggleMutation = useToggleHomeworkMutation()

  const filteredHomeworks = showCompleted ? homeworks : homeworks.filter(homework => !homework.completed)

  // Сортируем по приоритету: сначала просроченные, потом срочные, потом обычные
  const sortedHomeworks = useMemo(() => {
    return [...filteredHomeworks].sort((a, b) => {
      const aPriority = getPriorityInfo(a.dueDate, a.completed)
      const bPriority = getPriorityInfo(b.dueDate, b.completed)
      
      const priorityOrder: Record<string, number> = { overdue: 0, today: 1, urgent: 2, normal: 3, completed: 4 }
      const orderDiff = priorityOrder[aPriority.level] - priorityOrder[bPriority.level]
      
      if (orderDiff !== 0) return orderDiff
      
      // Если приоритет одинаковый, сортируем по дате
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
    })
  }, [filteredHomeworks])

  if (!filteredHomeworks.length) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-xl">📝 {showCompleted ? 'Домашних заданий нет' : 'Все задания выполнены!'}</p>
      </div>
    )
  }

  const handleToggleComplete = (homeworkId: string, currentStatus: boolean) => {
    toggleMutation.mutate({
      homeworkId,
      completed: !currentStatus
    })
  }

  return (
    <div className="grid grid-cols-1 gap-3 animate-in fade-in duration-500">
      {sortedHomeworks.map((homework, index) => {
        const priority = getPriorityInfo(homework.dueDate, homework.completed)
        const Icon = priority.icon
        const isToggling = toggleMutation.isPending
        
        return (
          <div
            key={homework.id}
            className={`p-4 border-2 rounded-lg shadow-sm hover:shadow-lg transition-all duration-200 ${priority.color} animate-in slide-in-from-left duration-200 ${
              isToggling ? 'opacity-50' : ''
            }`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start justify-between gap-4">
              {/* Левая часть - информация с кнопкой выполнения */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  {/* Кликабельная кнопка для отметки выполнения */}
                  <button
                    onClick={() => handleToggleComplete(homework.id, homework.completed)}
                    disabled={isToggling}
                    className={`
                      flex-shrink-0 transition-all duration-200 hover:scale-110 active:scale-95
                      ${isToggling ? 'cursor-wait' : 'cursor-pointer'}
                      ${homework.completed ? 'hover:text-gray-700' : 'hover:text-green-600'}
                    `}
                    title={homework.completed ? 'Отметить как невыполненное' : 'Отметить как выполненное'}
                  >
                    {homework.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-gray-500" />
                    ) : (
                      <Circle className="w-6 h-6 text-current" />
                    )}
                  </button>
                  <h3 className={`text-lg font-bold ${homework.completed ? 'line-through opacity-60' : ''}`}>
                    {homework.subject}
                  </h3>
                </div>
                
                <p className={`ml-9 mb-2 ${homework.completed ? 'line-through opacity-60' : ''}`}>
                  {homework.title}
                </p>
                
                <div className="ml-9 flex items-center gap-2 text-sm">
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{formatDate(homework.dueDate)}</span>
                </div>
              </div>

              {/* Правая часть - бейдж приоритета */}
              <div className={`${priority.badge} text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2 whitespace-nowrap`}>
                {priority.label}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
