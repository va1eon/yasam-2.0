import { supabase } from '@/shared/api/supabaseClient'
import type { Subject } from '@/shared/types'

export const fetchSubjects = async (): Promise<Subject[]> => {
  try {
    const { data, error } = await supabase
      .from('subjects')
      .select(`
        id,
        name,
        teacher_name,
        description,
        room,
        color
      `)
      .order('name', { ascending: true })

    if (error) {
      console.error('Error fetching subjects:', error)
      throw error
    }

    return (data || []).map(subject => ({
      id: subject.id,
      name: subject.name,
      teacher: subject.teacher_name,
      description: subject.description,
      room: subject.room,
      color: subject.color
    }))
  } catch (err) {
    console.error('Failed to fetch subjects:', err)
    throw err
  }
}
