import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/widgets/Layout'
import { DashboardPage } from '@/pages/Dashboard/DashboardPage'
import { AnalyticsPage } from '@/pages/Analytics/AnalyticsPage'
import { SchedulePage } from '@/pages/Schedule/SchedulePage'
import { TasksPage } from '@/pages/Tasks/TasksPage'
import { GradesPage } from '@/pages/Grades/GradesPage'
import { HomeworkPage } from '@/pages/Homework/HomeworkPage'
import { ChatPage } from '@/pages/Chat/ChatPage'
import { SubjectsPage } from '@/pages/Subjects/SubjectsPage'
import { ExamsPage } from '@/pages/Exams/ExamsPage'
import { ProfilePage } from '@/pages/Profile/ProfilePage'
import { LoginPage } from '@/pages/Auth/LoginPage'
import { ProtectedRoute } from '@/components/ProtectedRoute'


export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />
  },
  {
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: '/',
        element: <DashboardPage />
      },
      {
        path: '/analytics',
        element: <AnalyticsPage />
      },
      {
        path: '/schedule',
        element: <SchedulePage />
      },
      {
        path: '/tasks',
        element: <TasksPage />
      },
      {
        path: '/grades',
        element: <GradesPage />
      },
      {
        path: '/homework',
        element: <HomeworkPage />
      },
      {
        path: '/chat',
        element: <ChatPage />
      },
      {
        path: '/subjects',
        element: <SubjectsPage />
      },
      {
        path: '/exams',
        element: <ExamsPage />
      },
      {
        path: '/profile',
        element: <ProfilePage />
      }
    ]
  }
])