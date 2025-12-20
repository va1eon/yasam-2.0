import { useEffect, useRef } from 'react'
import { useAuth } from '@/shared/hooks/useAuth'
import type { Message } from '@/shared/types'

interface MessageListProps {
  messages: Message[]
}

// Компонент аватара с fallback на инициалы
const Avatar = ({ avatarUrl, authorName }: { avatarUrl?: string; authorName: string }) => {
  const getInitials = (name: string) => {
    const parts = name.trim().split(' ')
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase()
    }
    return name.slice(0, 2).toUpperCase()
  }

  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={authorName}
        className="w-8 h-8 rounded-full object-cover"
        onError={(e) => {
          // Fallback если изображение не загрузилось
          const target = e.target as HTMLImageElement
          target.style.display = 'none'
          target.nextElementSibling?.classList.remove('hidden')
        }}
      />
    )
  }

  return (
    <div
      className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-xs font-semibold">
      {getInitials(authorName)}
    </div>
  )
}

// Группировка сообщений по отправителю и времени
const groupMessages = (messages: Message[]) => {
  const groups: Array<{
    userId: string
    author: string
    avatarUrl?: string
    messages: Message[]
  }> = []

  messages.forEach((message, index) => {
    const prevMessage = index > 0 ? messages[index - 1] : null
    const isSameAuthor = prevMessage?.user_id === message.user_id

    // Группируем, если тот же автор и прошло меньше 2 минут
    const timeDiff = prevMessage
      ? new Date(message.created_at).getTime() - new Date(prevMessage.created_at).getTime()
      : Infinity
    const shouldGroup = isSameAuthor && timeDiff < 120000 // 2 минуты

    if (shouldGroup && groups.length > 0) {
      groups[groups.length - 1].messages.push(message)
    } else {
      groups.push({
        userId: message.user_id || '',
        author: message.author,
        avatarUrl: message.avatar_url,
        messages: [message]
      })
    }
  })

  return groups
}

export const MessageList = ({ messages }: MessageListProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { user } = useAuth()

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

  const messageGroups = groupMessages(messages)

  return (
    <div className="h-full overflow-y-auto bg-gray-50 rounded-lg p-4">
      <div className="space-y-4">
        {messageGroups.map((group, groupIndex) => {
          const isOwnMessage = user?.id === group.userId

          return (
            <div
              key={groupIndex}
              className={`flex gap-2 ${isOwnMessage ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Аватар (только для чужих сообщений слева) */}
              {!isOwnMessage && (
                <div className="flex-shrink-0 self-end">
                  <Avatar avatarUrl={group.avatarUrl} authorName={group.author} />
                </div>
              )}

              {/* Группа сообщений */}
              <div className={`flex flex-col gap-1 max-w-[70%] ${isOwnMessage ? 'items-end' : 'items-start'}`}>
                {/* Имя автора (только для чужих сообщений) */}
                {!isOwnMessage && (
                  <span className="text-xs font-medium text-gray-600 px-3">
                    {group.author}
                  </span>
                )}

                {/* Сообщения в группе */}
                {group.messages.map((message) => {
                  const messageDate = new Date(message.created_at)
                  const timeStr = messageDate.toLocaleTimeString('ru-RU', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })

                  return (
                    <div
                      key={message.id}
                      className={`
                        rounded-2xl px-4 py-2 shadow-sm
                        ${isOwnMessage
                        ? 'bg-primary text-white rounded-br-sm'
                        : 'bg-white text-gray-800 rounded-bl-sm'
                      }
                      `}
                    >
                      <p className="whitespace-pre-wrap break-words">
                        {message.content}
                      </p>
                      <div className={`flex items-center justify-end gap-1 mt-1`}>
                        <span className={`text-[10px] ${isOwnMessage ? 'text-white/70' : 'text-gray-500'}`}>
                          {timeStr}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Placeholder для выравнивания своих сообщений */}
              {isOwnMessage && <div className="w-8 flex-shrink-0" />}
            </div>
          )
        })}
        <div ref={messagesEndRef} />
      </div>
    </div>
  )
}
