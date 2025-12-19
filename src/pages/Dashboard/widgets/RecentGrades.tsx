import { Link } from 'react-router-dom'
import { GraduationCap } from 'lucide-react'
import { useGradesQuery } from '@/shared/api/grades/useGradesQuery'
import { useGradesUIStore } from '@/shared/store'

export const RecentGrades = () => {
  const { selectedQuarter } = useGradesUIStore()
  const { data: grades = [], isLoading } = useGradesQuery(selectedQuarter)
  
  const recentGrades = grades.slice(-5).reverse()

  const getGradeColor = (value: number) => {
    if (value === 5) return 'text-green-600 bg-green-50'
    if (value === 4) return 'text-blue-600 bg-blue-50'
    if (value === 3) return 'text-yellow-600 bg-yellow-50'
    return 'text-red-600 bg-red-50'
  }

  return (
    <div className="bg-white border border-gray-300 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-primary" />
          Последние оценки
        </h2>
        <Link to="/grades" className="text-sm text-primary hover:underline">
          Все оценки →
        </Link>
      </div>

      {isLoading ? (
        <p className="text-gray-500 text-center py-4">Загрузка...</p>
      ) : !recentGrades.length ? (
        <p className="text-gray-500 text-center py-4">Оценок пока нет</p>
      ) : (
        <ul className="space-y-2">
          {recentGrades.map((grade) => (
            <li
              key={grade.id}
              className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg"
            >
              <div>
                <span className="font-medium">{grade.subject}</span>
                <span className="text-xs text-gray-500 ml-2">{grade.date}</span>
              </div>
              <span className={`px-3 py-1 rounded-full font-bold ${getGradeColor(grade.value)}`}>
                {grade.value}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
