import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { useTasksStore, useTasksUIStore } from '@/shared/store'
import { Button } from '@/components/Button'

interface AddTaskModalProps {
  isOpen: boolean
  onClose: () => void
}

export const AddTaskModal = ({ isOpen, onClose }: AddTaskModalProps) => {
  const { addTask, updateTask, tasks } = useTasksStore()
  const {
    editingTaskId,
    formData,
    setFormTitle,
    setFormDescription,
    setFormPriority,
    setFormDueDate,
    loadTaskData,
    resetForm
  } = useTasksUIStore()
  const [error, setError] = useState<string | null>(null)

  const isEditing = editingTaskId !== null
  const editingTask = isEditing ? tasks.find(t => t.id === editingTaskId) : null

  // Загружаем данные задачи при открытии в режиме редактирования
  useEffect(() => {
    if (isOpen && isEditing && editingTask) {
      loadTaskData(editingTask)
    }
  }, [isOpen, isEditing, editingTask, loadTaskData])

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!formData.title.trim()) {
      setError('Название задачи обязательно')
      return
    }

    if (formData.title.length > 100) {
      setError('Название не должно превышать 100 символов')
      return
    }

    try {
      if (isEditing && editingTaskId) {
        // Редактирование существующей задачи
        updateTask(editingTaskId, {
          title: formData.title,
          description: formData.description || undefined,
          priority: formData.priority,
          dueDate: formData.dueDate || undefined
        })
      } else {
        // Создание новой задачи
        addTask(formData.title, formData.description || undefined, formData.priority)
      }

      // Reset form
      resetForm()
      setError(null)
      onClose()
    } catch (err) {
      console.error('Failed to save task:', err)
      setError(`Не удалось ${isEditing ? 'обновить' : 'создать'} задачу. Попробуйте снова.`)
    }
  }

  const handleClose = () => {
    resetForm()
    setError(null)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold">
            {isEditing ? 'Редактировать задачу' : 'Новая задача'}
          </h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {error && (
            <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Название задачи *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Например: Подготовить презентацию"
              maxLength={100}
              autoFocus
            />
            <p className="text-xs text-gray-500 mt-1">
              {formData.title.length}/100 символов
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Описание
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormDescription(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Добавьте детали задачи..."
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Приоритет
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setFormPriority('low')}
                className={`px-3 py-2 rounded-lg border-2 transition-colors ${
                  formData.priority === 'low'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 hover:border-blue-300'
                }`}
              >
                Низкий
              </button>
              <button
                type="button"
                onClick={() => setFormPriority('medium')}
                className={`px-3 py-2 rounded-lg border-2 transition-colors ${
                  formData.priority === 'medium'
                    ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                    : 'border-gray-300 hover:border-yellow-300'
                }`}
              >
                Средний
              </button>
              <button
                type="button"
                onClick={() => setFormPriority('high')}
                className={`px-3 py-2 rounded-lg border-2 transition-colors ${
                  formData.priority === 'high'
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-300 hover:border-red-300'
                }`}
              >
                Высокий
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Срок выполнения
            </label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormDueDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              type="submit"
              label={isEditing ? 'Сохранить' : 'Создать задачу'}
              onClick={() => {
              }}
              className="flex-1"
            />
            <Button
              label="Отмена"
              onClick={handleClose}
              className="flex-1 bg-gray-100 hover:bg-gray-200"
            />
          </div>
        </form>
      </div>
    </div>
  )
}
