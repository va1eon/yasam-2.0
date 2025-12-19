import { useQuery } from '@tanstack/react-query'
import { useExamsUIStore } from '@/shared/store'
import { TitlePage } from '@/components/TitlePage'
import { ExamCard } from './ExamCard'
import { ExamFilters } from './ExamFilters'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { ErrorMessage } from '@/components/ErrorMessage'
import { fetchExams } from '@/shared/api/exams/examsApi'

export const ExamsPage = () => {
  const { filter, setFilter } = useExamsUIStore()
  
  const { data: exams, isLoading, error } = useQuery({
    queryKey: ['exams'],
    queryFn: fetchExams
  })

  if (isLoading) return <LoadingSpinner />
  if (error) return <ErrorMessage message="Не удалось загрузить расписание экзаменов" />

  const filteredExams = filter === 'all' 
    ? exams 
    : exams?.filter(exam => exam.type === filter)

  // Сортировка по дате
  const sortedExams = [...(filteredExams || [])].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  )

  return (
    <>
      <TitlePage title="Расписание экзаменов" />
      
      <ExamFilters filter={filter} onFilterChange={setFilter} />
      
      <div className="space-y-4 mt-6">
        {sortedExams.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg">Экзаменов не найдено</p>
          </div>
        ) : (
          sortedExams.map(exam => (
            <ExamCard key={exam.id} exam={exam} />
          ))
        )}
      </div>
    </>
  )
}
