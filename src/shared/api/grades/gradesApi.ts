import { supabase } from '@/shared/api/supabaseClient'
import type { Grade, Quarter } from '@/shared/types'

export const fetchGrades = async (quarter: Quarter): Promise<Grade[]> => {
  try {
    const { data, error } = await supabase
      .from('grades')
      .select(`
        id,
        subject_name,
        value,
        date,
        quarter
      `)
      .eq('quarter', quarter)
      .order('date', { ascending: false })

    if (error) {
      console.error('Error fetching grades:', error)
      throw error
    }

    // Преобразуем данные из БД в формат Grade
    return (data || []).map(grade => ({
      id: grade.id,
      subject: grade.subject_name,
      value: grade.value,
      date: grade.date
    }))
  } catch (err) {
    console.error('Failed to fetch grades:', err)
    throw err
  }
}

// Функция для получения всех оценок (для аналитики) пока не реализовано
export const fetchAllGrades = async (): Promise<Grade[]> => {
  try {
    const { data, error } = await supabase
      .from('grades')
      .select(`
        id,
        subject_name,
        value,
        date,
        quarter
      `)
      .order('date', { ascending: false })

    if (error) {
      console.error('Error fetching all grades:', error)
      throw error
    }

    return (data || []).map(grade => ({
      id: grade.id,
      subject: grade.subject_name,
      value: grade.value,
      date: grade.date
    }))
  } catch (err) {
    console.error('Failed to fetch all grades:', err)
    throw err
  }
}