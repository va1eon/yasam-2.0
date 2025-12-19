import { supabase } from '@/shared/api/supabaseClient'
import type { Homework } from '@/shared/types'

export const fetchHomework = async (): Promise<Homework[]> => {
  try {
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      throw new Error('User not authenticated')
    }

    // Получаем домашние задания с информацией о выполнении
    const { data, error } = await supabase
      .from('homework')
      .select(`
        id,
        subject_name,
        title,
        description,
        due_date,
        homework_submissions!left (
          completed,
          submitted_at
        )
      `)
      .order('due_date', { ascending: true })

    if (error) {
      console.error('Error fetching homework:', error)
      throw error
    }

    // Преобразуем данные
    return (data || []).map(hw => ({
      id: hw.id,
      subject: hw.subject_name,
      title: hw.title,
      dueDate: hw.due_date,
      completed: hw.homework_submissions?.[0]?.completed || false,
      description: hw.description
    }))
  } catch (err) {
    console.error('Failed to fetch homework:', err)
    throw err
  }
}

// Функция для изменения статуса выполнения ДЗ
export const toggleHomeworkStatus = async (homeworkId: string, completed: boolean): Promise<void> => {
  try {
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      throw new Error('User not authenticated')
    }

    // Проверяем, есть ли уже запись о выполнении
    const { data: existing } = await supabase
      .from('homework_submissions')
      .select('id')
      .eq('homework_id', homeworkId)
      .eq('student_id', user.id)
      .single()

    if (existing) {
      // Обновляем существующую запись
      const { error } = await supabase
        .from('homework_submissions')
        .update({
          completed,
          submitted_at: completed ? new Date().toISOString() : null
        })
        .eq('id', existing.id)

      if (error) throw error
    } else {
      // Создаем новую запись
      const { error } = await supabase
        .from('homework_submissions')
        .insert({
          homework_id: homeworkId,
          student_id: user.id,
          completed,
          submitted_at: completed ? new Date().toISOString() : null
        })

      if (error) throw error
    }
  } catch (err) {
    console.error('Failed to toggle homework status:', err)
    throw err
  }
}