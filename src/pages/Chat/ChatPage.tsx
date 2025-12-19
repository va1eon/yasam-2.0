import { useEffect, useState, useCallback } from 'react'
import { RefreshCw } from 'lucide-react'
import { useChatSubscription } from '@/shared/api/chat/useChatSubscription'
import { fetchMessages } from '@/shared/api/chat/chatApi'
import type { Message } from '@/shared/types'
import { TitlePage } from '@/components/TitlePage'
import { ErrorMessage } from '@/components/ErrorMessage'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { Button } from '@/components/Button'
import { MessageList } from './MessageList'
import { MessageInput } from './MessageInput'

export const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadMessages = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const data = await fetchMessages()
      setMessages(data)
    } catch (err) {
      console.error('Failed to load messages:', err)
      setError('Не удалось загрузить сообщения')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadMessages()
  }, [loadMessages])

  useChatSubscription(message => {
    setMessages(prev => [...prev, message])
  })

  if (isLoading) return <LoadingSpinner />

  if (error) {
    return (
      <>
        <TitlePage title="Чат класса" />
        <ErrorMessage message={error} />
        <div className="mt-4">
          <Button
            label="Попробовать снова"
            leftIcon={<RefreshCw size={18} />}
            onClick={loadMessages}
            className="bg-primary text-white border-primary hover:bg-secondary"
          />
        </div>
      </>
    )
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <TitlePage title="Чат класса" />
      <div className="flex-1 overflow-hidden">
        <MessageList messages={messages} />
      </div>
      <MessageInput />
    </div>
  )
}
