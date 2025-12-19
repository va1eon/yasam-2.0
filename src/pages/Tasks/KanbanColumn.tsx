import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { TaskCard } from './TaskCard'
import type { Task, TaskStatus } from '@/shared/types'

interface KanbanColumnProps {
  id: TaskStatus
  title: string
  color: string
  tasks: Task[]
  onAddTask?: () => void
}

export const KanbanColumn = ({ id, title, color, tasks }: KanbanColumnProps) => {
  const { setNodeRef, isOver } = useDroppable({
    id,
  })

  return (
    <div className="flex-shrink-0 w-80">
      <div className={`rounded-lg ${color} p-4`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-lg">{title}</h3>
            <span className="bg-white px-2 py-1 rounded-full text-sm font-medium">
              {tasks.length}
            </span>
          </div>
        </div>

        <div
          ref={setNodeRef}
          className={`min-h-[500px] space-y-3 transition-colors ${
            isOver ? 'bg-white/30 rounded-lg' : ''
          }`}
        >
          <SortableContext
            items={tasks.map(t => t.id)}
            strategy={verticalListSortingStrategy}
          >
            {tasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </SortableContext>

          {tasks.length === 0 && (
            <div className="text-center text-gray-500 py-8">
              {id === 'todo' && 'Добавьте первую задачу'}
              {id === 'in-progress' && 'Перетащите задачу сюда'}
              {id === 'done' && 'Пока нет выполненных задач'}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
