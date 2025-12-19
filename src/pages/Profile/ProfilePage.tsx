import { useState, useEffect } from 'react'
import { useAuth } from '@/shared/hooks/useAuth'
import { updateProfile, updatePassword, uploadAvatar } from '@/shared/api/profile/profileApi'
import { TitlePage } from '@/components/TitlePage'
import { Button } from '@/components/Button'
import { LoadingSpinner } from '@/components/LoadingSpinner'
//@ts-ignore
import { User, Lock, Camera, Save } from 'lucide-react'

export const ProfilePage = () => {
  const { user, isLoading } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  // Форма профиля
  const [fullName, setFullName] = useState('')
  
  // Форма пароля
  //@ts-ignore
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // Аватар
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)

  // Обновляем fullName когда user загружается
  useEffect(() => {
    if (user) {
      setFullName(user.full_name)
    }
  }, [user])

  console.log('ProfilePage render:', { isLoading, hasUser: !!user, userName: user?.full_name })

  // Показываем loader только если действительно загружается и пользователя нет
  if (isLoading && !user) {
    console.log('ProfilePage: showing loader')
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner />
        <p className="ml-4 text-gray-500">Загрузка профиля...</p>
      </div>
    )
  }

  if (!isLoading && !user) {
    console.log('ProfilePage: no user after loading')
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Пользователь не найден</p>
      </div>
    )
  }

  if (!user) {
    console.log('ProfilePage: user is null, waiting...')
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner />
      </div>
    )
  }

  console.log('ProfilePage: rendering content for:', user.full_name)

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setAvatarFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSaveProfile = async () => {
    setError(null)
    setSuccess(null)
    setIsSaving(true)

    try {
      let avatarUrl = user.avatar_url

      // Загружаем аватар, если выбран новый
      if (avatarFile) {
        avatarUrl = await uploadAvatar(user.id, avatarFile)
      }

      // Обновляем профиль
      await updateProfile(user.id, {
        full_name: fullName,
        avatar_url: avatarUrl,
      })

      setSuccess('Профиль успешно обновлен!')
      setIsEditing(false)
      setAvatarFile(null)
      setAvatarPreview(null)

      // Перезагружаем страницу через 1 секунду, чтобы обновить данные
      setTimeout(() => {
        window.location.reload()
      }, 1000)
    } catch (err) {
      console.error('Failed to save profile:', err)
      setError('Не удалось сохранить изменения. Попробуйте снова.')
    } finally {
      setIsSaving(false)
    }
  }

  //@ts-ignore
  const handleChangePassword = async () => {
    setError(null)
    setSuccess(null)

    if (newPassword.length < 6) {
      setError('Пароль должен содержать минимум 6 символов')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Пароли не совпадают')
      return
    }

    setIsSaving(true)

    try {
      await updatePassword(newPassword)
      setSuccess('Пароль успешно изменен!')
      setShowPasswordForm(false)
      setNewPassword('')
      setConfirmPassword('')
    } catch (err) {
      console.error('Failed to change password:', err)
      setError('Не удалось изменить пароль. Попробуйте снова.')
    } finally {
      setIsSaving(false)
    }
  }

  // Получаем инициалы для аватара если не загружено изображение
  const getInitials = (name: string) => {
    const parts = name.split(' ')
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    }
    return name.substring(0, 2).toUpperCase()
  }

  const currentAvatar = avatarPreview || user.avatar_url

  return (
    <>
      <TitlePage title="Мой профиль" />

      <div className="max-w-2xl mx-auto">
        {/* Сообщения */}
        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            {success}
          </div>
        )}

        {/* Карточка профиля */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-start gap-6">
            {/* Аватар */}
            <div className="relative">
              {currentAvatar ? (
                <img
                  src={currentAvatar}
                  alt={user.full_name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-primary"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold border-4 border-primary">
                  {getInitials(user.full_name)}
                </div>
              )}

              {isEditing && (
                <label className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg cursor-pointer hover:bg-gray-100 transition-colors">
                  <Camera size={20} className="text-primary" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Информация */}
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Полное имя
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Иванов Иван Иванович"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    {user.full_name}
                  </h2>
                  <p className="text-gray-600 mb-1">{user.email}</p>
                  <p className="text-sm text-gray-500 capitalize">
                    Роль: {user.role === 'student' ? 'Ученик' : user.role === 'teacher' ? 'Учитель' : 'Админ'}
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Кнопки действий */}
          <div className="mt-6 flex gap-2">
            {isEditing ? (
              <>
                <Button
                  label={isSaving ? 'Сохранение...' : 'Сохранить'}
                  leftIcon={<Save size={18} />}
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                  className="bg-primary text-white border-primary hover:bg-secondary disabled:bg-gray-300"
                />
                <Button
                  label="Отмена"
                  onClick={() => {
                    setIsEditing(false)
                    setFullName(user.full_name)
                    setAvatarFile(null)
                    setAvatarPreview(null)
                    setError(null)
                  }}
                  disabled={isSaving}
                  className="bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300"
                />
              </>
            ) : (
              <Button
                label="Редактировать профиль"
                leftIcon={<User size={18} />}
                onClick={() => setIsEditing(true)}
                className="bg-primary text-white border-primary hover:bg-secondary"
              />
            )}
          </div>
        </div>

        {/* Изменение пароля */}
        {/** <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Lock size={20} className="text-primary" />
            Безопасность
          </h3>

          {!showPasswordForm ? (
            <Button
              label="Изменить пароль"
              leftIcon={<Lock size={18} />}
              onClick={() => setShowPasswordForm(true)}
              className="bg-white text-primary border-primary hover:bg-primary hover:text-white"
            />
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Новый пароль
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Минимум 6 символов"
                  minLength={6}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Подтвердите пароль
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Повторите пароль"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  label={isSaving ? 'Сохранение...' : 'Изменить пароль'}
                  onClick={handleChangePassword}
                  disabled={isSaving}
                  className="bg-primary text-white border-primary hover:bg-secondary disabled:bg-gray-300"
                />
                <Button
                  label="Отмена"
                  onClick={() => {
                    setShowPasswordForm(false)
                    setNewPassword('')
                    setConfirmPassword('')
                    setError(null)
                  }}
                  disabled={isSaving}
                  className="bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300"
                />
              </div>
            </div>
          )}
        </div> **/}
      </div>
    </>
  )
}
