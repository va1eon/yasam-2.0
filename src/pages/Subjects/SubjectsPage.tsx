import { useQuery } from '@tanstack/react-query'
import { TitlePage } from '@/components/TitlePage'
import { SubjectCard } from './SubjectCard'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { ErrorMessage } from '@/components/ErrorMessage'
import { fetchSubjects } from '@/shared/api/subjects/subjectsApi'

export const SubjectsPage = () => {
  const { data: subjects, isLoading, error } = useQuery({
    queryKey: ['subjects'],
    queryFn: fetchSubjects
  })

  if (isLoading) return <LoadingSpinner />
  if (error) return <ErrorMessage message="Не удалось загрузить список предметов" />

  return (
    <>
      <TitlePage title="Список предметов" />
      
      {subjects && subjects.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">Предметы не найдены</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects?.map(subject => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      )}
    </>
  )
}
