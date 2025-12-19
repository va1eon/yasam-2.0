import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Trash2, Clock, AlertCircle, Edit2 } from 'lucide-react'
import { useTasksStore, useTasksUIStore } from '@/shared/store'
import { formatDate } from '@/shared/utils/dateHelpers'
import type { Task } from '@/shared/types'

interface TaskCardProps {
  task: Task
  isDragging?: boolean
}

export const TaskCard = ({ task, isDragging = false }: TaskCardProps) => {
  const { removeTask } = useTasksStore()
  const { openEditModal } = useTasksUIStore()
  
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isSortableDragging ? 0.5 : 1,
  }

  const getPriorityColor = (priority?: Task['priority']) => {
    switch (priority) {
      case 'high':
        return 'border-l-4 border-l-red-500'
      case 'medium':
        return 'border-l-4 border-l-yellow-500'
      case 'low':
        return 'border-l-4 border-l-blue-500'
      default:
        return 'border-l-4 border-l-gray-300'
    }
  }

  const getPriorityLabel = (priority?: Task['priority']) => {
    switch (priority) {
      case 'high':
        return { text: 'Высокий', color: 'bg-red-100 text-red-700' }
      case 'medium':
        return { text: 'Средний', color: 'bg-yellow-100 text-yellow-700' }
      case 'low':
        return { text: 'Низкий', color: 'bg-blue-100 text-blue-700' }
      default:
        return null
    }
  }

  const priorityLabel = getPriorityLabel(task.priority)

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`
        bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing
        ${getPriorityColor(task.priority)}
        ${isDragging ? 'shadow-xl' : ''}
      `}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="font-semibold text-base flex-1">{task.title}</h4>
        <div className="flex gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation()
              openEditModal(task.id)
            }}
            className="text-gray-400 hover:text-blue-500 transition-colors p-1"
            title="Редактировать задачу"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              if (confirm('Удалить задачу?')) {
                removeTask(task.id)
              }
            }}
            className="text-gray-400 hover:text-red-500 transition-colors p-1"
            title="Удалить задачу"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {task.description && (
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex items-center gap-2 flex-wrap">
        {priorityLabel && (
          <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${priorityLabel.color}`}>
            <AlertCircle className="w-3 h-3" />
            {priorityLabel.text}
          </span>
        )}

        {task.dueDate && (
          <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDate(task.dueDate)}
          </span>
        )}
      </div>
    </div>
  )
}
