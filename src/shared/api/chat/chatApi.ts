import { supabase } from '@/shared/api/supabaseClient'
import type { Message } from '@/shared/types'

export const fetchMessages = async (): Promise<Message[]> => {
  const {data, error} = await supabase.from('messages').select('*').order('created_at', {ascending: true})

  if (error) throw error

  return data
}

export const sendMessage = async (message: Omit<Message, 'id' | 'created_at'>) => {
  const {error} = await supabase.from('messages').insert(message)

  if (error) throw error
}