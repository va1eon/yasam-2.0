import { useState, useRef, useEffect } from 'react'
import { sendMessage } from '@/shared/api/chat/chatApi'
import { useChatUIStore } from '@/shared/store'
import { useAuth } from '@/shared/hooks/useAuth'
import { Send } from 'lucide-react'

export const MessageInput = () => {
  const { draft, setDraft } = useChatUIStore()
  const { user } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Автоматическая подстройка высоты textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`
    }
  }, [draft])

  const submit = async () => {
    if (!draft.trim() || !user) return

    setIsLoading(true)
    setError(null)

    try {
      await sendMessage({
        user_id: user.id,
        author: user.full_name,
        content: draft.trim(),
        avatar_url: user.avatar_url,
      })
      setDraft('')
    } catch (err) {
      console.error('Failed to send message:', err)
      setError('Не удалось отправить сообщение. Попробуйте снова.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <div className="mt-4 bg-white rounded-lg shadow-sm border border-gray-200 p-3">
      {error && (
        <div className="mb-2 p-2 bg-red-100 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}
      <div className="flex gap-3 items-center">
        <textarea
          ref={textareaRef}
          value={draft}
          onChange={event => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Введите сообщение..."
          disabled={isLoading}
          rows={1}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:bg-gray-100 resize-none max-h-[200px] overflow-y-auto"
        />
        <button
          onClick={submit}
          disabled={isLoading || !draft.trim()}
          className="flex-shrink-0 p-3 rounded-full bg-primary text-white flex gap-2 items-center justify-center hover:bg-secondary disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 shadow-sm"
          title={isLoading ? 'Отправка...' : 'Отправить'}
        >
          <Send size={18} />
          <span className="hidden md:inline">{isLoading ? 'Отправка...' : 'Отправить'}</span>
        </button>
      </div>
    </div>
  )
}
