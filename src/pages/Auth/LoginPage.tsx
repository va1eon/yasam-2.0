import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/shared/hooks/useAuth'
import { useAuthUIStore } from '@/shared/store'
import { Button } from '@/components/Button'
import { LogIn, UserPlus, AlertCircle } from 'lucide-react'

export const LoginPage = () => {
  const navigate = useNavigate()
  const { signIn, signUp } = useAuth()

  // состояния UI
  const {
    isSignUp,
    email,
    password,
    fullName,
    setEmail,
    setPassword,
    setFullName,
    toggleMode,
    resetForm
  } = useAuthUIStore()

  // состояние загрузки и ошибки
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      if (isSignUp) {
        if (!fullName.trim()) {
          setError('Введите ваше полное имя')
          setIsLoading(false)
          return
        }
        await signUp(email, password, fullName)
        resetForm()
        alert('Регистрация успешна! Проверьте почту для подтверждения.') // TODO: Пока выключено в Supabase
      } else {
        await signIn(email, password)
        resetForm()
        navigate('/')
      }
    } catch (err) {
      console.error('Auth error:', err)
      const error = err as { message?: string }

      // Обработка различных ошибок Supabase
      if (error.message?.includes('Invalid login credentials')) {
        setError('Неверный email или пароль')
      } else if (error.message?.includes('Email not confirmed')) {
        setError('Пожалуйста, подтвердите email')
      } else if (error.message?.includes('User already registered')) {
        setError('Пользователь с таким email уже зарегистрирован')
      } else if (error.message?.includes('Password should be at least 6 characters')) {
        setError('Пароль должен содержать минимум 6 символов')
      } else {
        setError(error.message || 'Произошла ошибка. Попробуйте снова.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8">

          {/* Логотип и заголовок */}
          <div className="flex flex-col items-center gap-3 mb-8">
            <div className="flex items-center justify-center gap-3">
              <img className="max-w-1/5 rounded-6px" src="/images/logo.png" width="1024" height="1024"
                   alt="Логотип Я САМ"
                   loading="eager" />
              <h1 className="text-3xl font-bold text-primary mb-2">
                Я <span className="text-secondary">САМ</span>
              </h1>
            </div>
            <p className="text-gray-600">
              {isSignUp ? 'Создайте аккаунт' : 'Войдите в систему'}
            </p>
          </div>

          {/* Сообщение об ошибке */}
          {error && (
            <div className="mb-4 p-4 bg-red-100 border border-red-400 rounded-lg flex items-start gap-2">
              <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Форма */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Полное имя
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Иванов Иван Иванович"
                  disabled={isLoading}
                  required={isSignUp}
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="student@school.ru"
                disabled={isLoading}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Пароль
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="••••••••"
                disabled={isLoading}
                required
                minLength={6}
              />
              {isSignUp && (
                <p className="text-xs text-gray-500 mt-1">
                  Минимум 6 символов
                </p>
              )}
            </div>

            <Button
              type="submit"
              label={isLoading ? 'Загрузка...' : (isSignUp ? 'Зарегистрироваться' : 'Войти')}
              leftIcon={isSignUp ? <UserPlus size={20} /> : <LogIn size={20} />}
              disabled={isLoading}
              onClick={() => {
              }}
              className="w-full bg-primary text-white"
            />
          </form>

          {/* Переключение между входом и регистрацией */}
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => {
                toggleMode()
                setError(null)
              }}
              className="text-primary hover:text-secondary transition-colors font-medium"
              disabled={isLoading}
            >
              {isSignUp
                ? 'Уже есть аккаунт? Войти'
                : 'Нет аккаунта? Зарегистрироваться'
              }
            </button>
          </div>

          {/* Demo аккаунт (для разработки) */}
          {!isSignUp && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-xs text-blue-800 font-medium mb-2">
                🔧 Демо-доступ (для тестирования):
              </p>
              <p className="text-xs text-blue-700">
                Email: student@example.com<br />
                Пароль: 123456
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-6">
          © 2025 Я САМ. Все права защищены.
        </p>
      </div>
    </div>
  )
}
