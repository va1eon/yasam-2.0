import type { Grade } from '@/shared/types'
import { useMemo } from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

type GradesListProps = {
  grades: Grade[]
}

const getGradeColor = (value: number): string => {
  if (value >= 5) return 'bg-green-100 border-green-400 text-green-800'
  if (value >= 4) return 'bg-blue-100 border-blue-400 text-blue-800'
  if (value >= 3) return 'bg-yellow-100 border-yellow-400 text-yellow-800'
  return 'bg-red-100 border-red-400 text-red-800'
}

const getGradeBadgeColor = (value: number): string => {
  if (value >= 5) return 'bg-green-500 text-white'
  if (value >= 4) return 'bg-blue-500 text-white'
  if (value >= 3) return 'bg-yellow-500 text-white'
  return 'bg-red-500 text-white'
}

const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })
}

export const GradesList = (props: GradesListProps) => {
  const {grades} = props

  // Группируем оценки по предметам
  const groupedGrades = useMemo(() => {
    const grouped = grades.reduce((acc, grade) => {
      if (!acc[grade.subject]) {
        acc[grade.subject] = []
      }
      acc[grade.subject].push(grade)
      return acc
    }, {} as Record<string, Grade[]>)

    // Сортируем оценки внутри каждого предмета по дате
    Object.keys(grouped).forEach(subject => {
      grouped[subject].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    })

    return grouped
  }, [grades])

  // Вычисляем статистику по каждому предмету
  const getSubjectStats = (subjectGrades: Grade[]) => {
    const avg = subjectGrades.reduce((sum, g) => sum + g.value, 0) / subjectGrades.length
    const lastGrade = subjectGrades[0]?.value
    const prevGrade = subjectGrades[1]?.value
    
    let trend: 'up' | 'down' | 'stable' = 'stable'
    if (prevGrade !== undefined) {
      if (lastGrade > prevGrade) trend = 'up'
      else if (lastGrade < prevGrade) trend = 'down'
    }

    return { avg: avg.toFixed(1), trend, lastGrade }
  }

  if (!grades.length) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-xl">📚 Оценок пока нет</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-7 animate-in fade-in duration-500">
      {Object.entries(groupedGrades).map(([subject, subjectGrades]) => {
        const stats = getSubjectStats(subjectGrades)
        const cardColor = getGradeColor(stats.lastGrade)
        
        return (
          <div
            key={subject}
            className={`p-5 border-2 rounded-lg shadow-md hover:shadow-xl transition-all duration-200 hover:scale-[1.02] ${cardColor}`}
          >
            {/* Заголовок с предметом */}
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-bold">{subject}</h3>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Средняя: {stats.avg}</span>
                {stats.trend === 'up' && <TrendingUp className="w-5 h-5 text-green-600" />}
                {stats.trend === 'down' && <TrendingDown className="w-5 h-5 text-red-600" />}
                {stats.trend === 'stable' && <Minus className="w-5 h-5 text-gray-600" />}
              </div>
            </div>

            {/* Список оценок */}
            <div className="flex flex-wrap gap-2">
              {subjectGrades.map((grade, index) => (
                <div
                  key={grade.id}
                  className={`group relative animate-in slide-in-from-bottom duration-200`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl font-bold ${getGradeBadgeColor(grade.value)} shadow-sm hover:shadow-md transition-all cursor-pointer`}
                    title={`${grade.value} - ${formatDate(grade.date)}`}
                  >
                    {grade.value}
                  </div>
                  {/* Tooltip с датой */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    {formatDate(grade.date)}
                  </div>
                </div>
              ))}
            </div>

            {/* Прогресс-бар */}
            <div className="mt-4">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                  style={{ width: `${(parseFloat(stats.avg) / 5) * 100}%` }}
                />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
