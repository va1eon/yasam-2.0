import { useEffect } from 'react'
import { supabase } from '@/shared/api/supabaseClient'
import type { Message } from '@/shared/types'

export const useChatSubscription = (onMessage: (message: Message) => void) => {
  useEffect(() => {
    const channel = supabase
      .channel('message')
      .on('postgres_changes', {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
        },
        payload => {
          onMessage(payload.new as Message)
        }
      )
      .subscribe()
    return () => {
      supabase.removeChannel(channel)
    }
  }, [onMessage])
}
