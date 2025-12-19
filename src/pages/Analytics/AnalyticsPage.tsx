import { TitlePage } from '@/components/TitlePage'
import { GradesChart } from './charts/GradesChart'
import { SubjectPerformance } from './charts/SubjectPerformance'
import { HomeworkProgress } from './charts/HomeworkProgress'
import { AttendanceChart } from './charts/AttendanceChart'

export const AnalyticsPage = () => {
  return (
    <>
      <TitlePage title="Аналитика и статистика" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GradesChart />
        <SubjectPerformance />
        <HomeworkProgress />
        <AttendanceChart />
      </div>
    </>
  )
}
