import { supabase } from '@/shared/api/supabaseClient'
import type { User } from '@/shared/types'

// Обновление профиля пользователя
export const updateProfile = async (userId: string, updates: Partial<User>): Promise<User> => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .update({
        full_name: updates.full_name,
        avatar_url: updates.avatar_url,
      })
      .eq('id', userId)
      .select()
      .single()

    if (error) {
      console.error('Error updating profile:', error)
      throw error
    }

    return data as User
  } catch (err) {
    console.error('Failed to update profile:', err)
    throw err
  }
}

// Изменение пароля
export const updatePassword = async (newPassword: string): Promise<void> => {
  try {
    const { error } = await supabase.auth.updateUser({
      password: newPassword
    })

    if (error) {
      console.error('Error updating password:', error)
      throw error
    }
  } catch (err) {
    console.error('Failed to update password:', err)
    throw err
  }
}

// Загрузка аватара в Supabase Storage
export const uploadAvatar = async (userId: string, file: File): Promise<string> => {
  try {
    const fileExt = file.name.split('.').pop()
    const fileName = `${userId}.${fileExt}`
    const filePath = fileName  // Без префикса avatars/, т.к. bucket уже называется avatars

    console.log('Uploading avatar:', { fileName, filePath, bucket: 'avatars' })

    // Удаляем старый аватар, если есть
    await supabase.storage
      .from('avatars')
      .remove([filePath])

    // Загружаем новый
    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, file, { upsert: true })

    if (uploadError) {
      console.error('Error uploading avatar:', uploadError)
      throw uploadError
    }

    console.log('Avatar uploaded successfully')

    // Получаем публичный URL
    const { data } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath)

    console.log('Avatar public URL:', data.publicUrl)

    return data.publicUrl
  } catch (err) {
    console.error('Failed to upload avatar:', err)
    throw err
  }
}
