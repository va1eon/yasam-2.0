import type { ReactElement } from 'react'
import { NavLink } from 'react-router-dom'
import classNames from 'classnames'
import {
  Home,
  BarChart3,
  CalendarDays,
  GraduationCap,
  ListTodo,
  NotebookPen,
  MessageSquare,
  BookOpen,
  ClipboardList
} from 'lucide-react'
import { UserMenu } from './UserMenu'

const links: { id: string, path: string, label: string, icon: ReactElement }[] = [
  { id: '0', path: '/', label: 'Главная', icon: <Home /> },
  { id: '1', path: '/analytics', label: 'Аналитика', icon: <BarChart3 /> },
  { id: '2', path: '/schedule', label: 'Расписание', icon: <CalendarDays /> },
  { id: '3', path: '/exams', label: 'Экзамены', icon: <ClipboardList /> },
  { id: '4', path: '/tasks', label: 'Список дел', icon: <ListTodo /> },
  { id: '5', path: '/grades', label: 'Оценки', icon: <GraduationCap /> },
  { id: '6', path: '/homework', label: 'Домашнее задание', icon: <NotebookPen /> },
  { id: '7', path: '/subjects', label: 'Предметы', icon: <BookOpen /> },
  { id: '8', path: '/chat', label: 'Чат класса', icon: <MessageSquare /> },
]

export const Sidebar = () => {
  return (
    <aside className="w-80 p-4 border-r border-solid border-gray-300 flex flex-col h-screen">
      {/* Логотип */}
      <div className="flex items-center mb-6 text-center gap-3">
        <img className="max-w-1/4 rounded-6px" src="/images/logo.png" width="1024" height="1024" alt="Логотип Я САМ"
             loading="eager" />
        <h1 className="text-2xl font-bold text-primary">Я <span className="text-secondary">САМ</span></h1>
      </div>

      {/* Навигация */}
      <nav className="flex-1 overflow-y-auto">
        <ul className="grid gap-2">
          {links.map(({ id, path, label, icon }) => (
            <li key={id}>
              <NavLink
                className={({ isActive }) => classNames(
                  'flex items-center gap-2 p-2 text-base font-medium rounded-6px transition-all',
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-primary hover:bg-primary hover:text-white'
                )}
                to={path}
              >
                {icon}
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Меню пользователя */}
      <div className="mt-4 pt-4 border-t border-gray-300">
        <UserMenu />
      </div>
    </aside>
  )
}
