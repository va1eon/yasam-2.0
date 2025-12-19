import { TitlePage } from '@/components/TitlePage'
import { TodaySchedule } from './widgets/TodaySchedule'
import { RecentGrades } from './widgets/RecentGrades'
import { UpcomingHomework } from './widgets/UpcomingHomework'
import { QuickStats } from './widgets/QuickStats'

export const DashboardPage = () => {
  return (
    <>
      <TitlePage title="Главная" />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <QuickStats />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TodaySchedule />
        <div className="flex flex-col gap-6">
          <RecentGrades />
          <UpcomingHomework />
        </div>
      </div>
    </>
  )
}
