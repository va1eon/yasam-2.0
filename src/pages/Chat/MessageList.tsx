import { useEffect, useRef } from 'react'
import type { Message } from '@/shared/types'

interface MessageListProps {
  messages: Message[]
}

export const MessageList = ({messages}: MessageListProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  if (messages.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p>Нет сообщений. Начните общение!</p>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto bg-gray-50 rounded-lg p-4">
      <div className="space-y-3">
        {messages.map(message => {
          const messageDate = new Date(message.created_at)
          const timeStr = messageDate.toLocaleTimeString('ru-RU', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })

          return (
            <div 
              key={message.id}
              className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-gray-800">
                  {message.author}
                </span>
                <span className="text-xs text-gray-500">
                  {timeStr}
                </span>
              </div>
              <p className="text-gray-700 whitespace-pre-wrap">
                {message.content}
              </p>
            </div>
          )
        })}
        <div ref={messagesEndRef} />
      </div>
    </div>
  )
}
