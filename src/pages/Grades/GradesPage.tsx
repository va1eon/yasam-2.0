import { useGradesQuery } from '@/shared/api/grades/useGradesQuery'
import { useGradesUIStore } from '@/shared/store'
import { TitlePage } from '@/components/TitlePage'
import { ErrorMessage } from '@/components/ErrorMessage'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { QuarterTabs } from '@/pages/Grades/QuarterTabs'
import { GradesList } from '@/pages/Grades/GradesList'

export const GradesPage = () => {
  const { selectedQuarter, setQuarter } = useGradesUIStore()
  const { data, isLoading, error } = useGradesQuery(selectedQuarter)

  if (isLoading) return <LoadingSpinner />

  if (error) {
    console.error('Failed to load grades:', error)
    return <ErrorMessage message="Не удалось загрузить оценки" />
  }

  return (
    <>
      <TitlePage title="Успеваемость" />
      <QuarterTabs quarter={selectedQuarter} onChange={setQuarter} />
      <GradesList grades={data ?? []} />
    </>
  )
}
