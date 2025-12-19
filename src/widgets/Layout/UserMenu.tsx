import { useState } from 'react'
import { useAuth } from '@/shared/hooks/useAuth'
import { useUserMenuUIStore } from '@/shared/store'
import { LogOut, User, ChevronDown } from 'lucide-react'

export const UserMenu = () => {
  const {user, signOut} = useAuth()
  const { isOpen, toggle, close } = useUserMenuUIStore()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleSignOut = async () => {
    setIsLoggingOut(true)
    try {
      await signOut()
    } catch (error) {
      console.error('Error signing out:', error)
      alert('Не удалось выйти. Попробуйте снова.')
    } finally {
      setIsLoggingOut(false)
      close()
    }
  }

  if (!user) return null

  // Получаем инициалы из имени
  const getInitials = (name: string) => {
    const parts = name.split(' ')
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    }
    return name.substring(0, 2).toUpperCase()
  }

  return (
    <div className="relative">
      <button
        onClick={toggle}
        className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition-colors w-full"
      >
        {/* Аватар */}
        <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-semibold">
          {user.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.full_name}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            getInitials(user.full_name)
          )}
        </div>

        {/* Информация о пользователе */}
        <div className="flex-1 text-left">
          <p className="text-sm font-semibold text-gray-800 truncate">
            {user.full_name}
          </p>
          <p className="text-xs text-gray-500 capitalize">
            {user.role === 'student' ? 'Ученик' : user.role === 'teacher' ? 'Учитель' : 'Админ'}
          </p>
        </div>

        <ChevronDown
          size={16}
          className={`text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown меню */}
      {isOpen && (
        <>
          {/* Overlay для закрытия меню */}
          <div
            className="fixed inset-0 z-10"
            onClick={close}
          />

          {/* Само меню */}
          <div
            className="absolute bottom-full left-0 right-0 mb-2 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-20">
            <div className="px-4 py-2 border-b border-gray-200">
              <p className="text-sm font-medium text-gray-800 truncate">
                {user.full_name}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {user.email}
              </p>
            </div>

            <a
              href="/profile"
              className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
              onClick={close}
            >
              <User size={16} />
              Мой профиль
            </a>

            <button
              className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
              onClick={handleSignOut}
              disabled={isLoggingOut}
            >
              <LogOut size={16} />
              {isLoggingOut ? 'Выход...' : 'Выйти'}
            </button>
          </div>
        </>
      )}
    </div>
  )
}
