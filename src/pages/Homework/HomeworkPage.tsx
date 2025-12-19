import { TitlePage } from '@/components/TitlePage'
import { ErrorMessage } from '@/components/ErrorMessage'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { HomeworkFilters } from '@/pages/Homework/HomeworkFilters'
import { HomeworkList } from '@/pages/Homework/HomeworkList'
import { useHomeworkQuery } from '@/shared/api/homework/useHomeworkQuery'

export const HomeworkPage = () => {
  const {data, isLoading, error} = useHomeworkQuery()

  if (isLoading) return <LoadingSpinner />
  
  if (error) {
    console.error('Failed to load homework:', error)
    return <ErrorMessage message="Не удалось загрузить домашние задания" />
  }

  return (
    <>
      <TitlePage title="Домашние задания" />
      <HomeworkFilters />
      <HomeworkList homeworks={data ?? []} />
    </>
  )
}
