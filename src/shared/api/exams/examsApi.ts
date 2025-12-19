import { supabase } from '@/shared/api/supabaseClient'
import type { Exam } from '@/shared/types'

export const fetchExams = async (): Promise<Exam[]> => {
  try {
    const { data, error } = await supabase
      .from('exams')
      .select(`
        id,
        subject_name,
        date,
        start_time,
        end_time,
        room,
        teacher,
        type
      `)
      .order('date', { ascending: true })

    if (error) {
      console.error('Error fetching exams:', error)
      throw error
    }

    return (data || []).map(exam => ({
      id: exam.id,
      subject: exam.subject_name,
      date: exam.date,
      startTime: exam.start_time,
      endTime: exam.end_time,
      room: exam.room,
      teacher: exam.teacher,
      type: exam.type as 'exam' | 'test' | 'control'
    }))
  } catch (err) {
    console.error('Failed to fetch exams:', err)
    throw err
  }
}

// Функция для получения экзаменов по типу
export const fetchExamsByType = async (type?: 'exam' | 'test' | 'control'): Promise<Exam[]> => {
  try {
    let query = supabase
      .from('exams')
      .select(`
        id,
        subject_name,
        date,
        start_time,
        end_time,
        room,
        teacher,
        type
      `)
      .order('date', { ascending: true })

    if (type) {
      query = query.eq('type', type)
    }

    const { data, error } = await query

    if (error) {
      console.error('Error fetching exams by type:', error)
      throw error
    }

    return (data || []).map(exam => ({
      id: exam.id,
      subject: exam.subject_name,
      date: exam.date,
      startTime: exam.start_time,
      endTime: exam.end_time,
      room: exam.room,
      teacher: exam.teacher,
      type: exam.type as 'exam' | 'test' | 'control'
    }))
  } catch (err) {
    console.error('Failed to fetch exams by type:', err)
    throw err
  }
}
