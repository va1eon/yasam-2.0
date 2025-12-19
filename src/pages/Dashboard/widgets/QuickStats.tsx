import { BookOpen, CheckCircle, TrendingUp } from 'lucide-react'
import { useGradesQuery } from '@/shared/api/grades/useGradesQuery'
import { useHomeworkQuery } from '@/shared/api/homework/useHomeworkQuery'
import { useTasksStore, useGradesUIStore } from '@/shared/store'

export const QuickStats = () => {
  const { selectedQuarter } = useGradesUIStore()
  const { data: grades = [] } = useGradesQuery(selectedQuarter)
  const { data: homeworks = [] } = useHomeworkQuery()
  const tasks = useTasksStore(state => state.tasks)

  // Средняя балл оценки
  const averageGrade = grades.length > 0
    ? (grades.reduce((sum, grade) => sum + grade.value, 0) / grades.length).toFixed(2)
    : '0'

  // Процент выполнения дз
  const completedHomework = homeworks.filter(hw => hw.completed).length
  const totalHomework = homeworks.length
  const homeworkCompletionRate = totalHomework > 0
    ? Math.round((completedHomework / totalHomework) * 100)
    : 0

  // Процент выполнения задач
  const completedTasks = tasks.filter(task => task.status === 'done').length
  const totalTasks = tasks.length
  const tasksCompletionRate = totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0

  const stats = [
    {
      id: 1,
      label: 'Средний балл',
      value: averageGrade,
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    {
      id: 2,
      label: 'Выполнено ДЗ',
      value: `${homeworkCompletionRate}%`,
      icon: <BookOpen className="w-6 h-6" />,
      color: 'bg-green-50 text-green-600 border-green-200'
    },
    {
      id: 3,
      label: 'Выполнено задач',
      value: `${tasksCompletionRate}%`,
      icon: <CheckCircle className="w-6 h-6" />,
      color: 'bg-purple-50 text-purple-600 border-purple-200'
    }
  ]

  return (
    <>
      {stats.map(stat => (
        <div
          key={stat.id}
          className={`border rounded-lg p-6 ${stat.color}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium opacity-80">{stat.label}</p>
              <p className="text-3xl font-bold mt-2">{stat.value}</p>
            </div>
            <div className="opacity-80">
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </>
  )
}
