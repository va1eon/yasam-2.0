import { useState } from 'react'
import { sendMessage } from '@/shared/api/chat/chatApi'
import { useChatUIStore } from '@/shared/store'
import { useAuth } from '@/shared/hooks/useAuth'
import { Button } from '@/components/Button'
import { Send } from 'lucide-react'

export const MessageInput = () => {
  const { draft, setDraft } = useChatUIStore()
  const { user } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submit = async () => {
    if (!draft.trim() || !user) return

    setIsLoading(true)
    setError(null)

    try {
      await sendMessage({
        user_id: user.id,
        author: user.full_name,
        content: draft,
      })
      setDraft('')
    } catch (err) {
      console.error('Failed to send message:', err)
      setError('Не удалось отправить сообщение. Попробуйте снова.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <div className="mt-4">
      {error && (
        <div className="mb-2 p-2 bg-red-100 text-red-700 rounded text-sm">
          {error}
        </div>
      )}
      <div className="flex gap-2">
        <input
          value={draft}
          onChange={event => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Введите сообщение..."
          disabled={isLoading}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:bg-gray-100"
        />
        <Button
          onClick={submit}
          label={isLoading ? 'Отправка...' : 'Отправить'}
          leftIcon={<Send size={18} />}
          disabled={isLoading || !draft.trim()}
          className="bg-primary text-white border-primary hover:bg-secondary disabled:bg-gray-300 disabled:cursor-not-allowed"
        />
      </div>
    </div>
  )
}
