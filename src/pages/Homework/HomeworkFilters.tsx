import { useHomeworkUIStore } from '@/shared/store'
import { CheckCircle2, Circle } from 'lucide-react'

export const HomeworkFilters = () => {
  const { showCompleted, toggleShowCompleted } = useHomeworkUIStore()

  return (
    <div className="mb-6 flex items-center gap-3 p-3 bg-white border border-gray-300 rounded-lg shadow-sm">
      <button
        onClick={toggleShowCompleted}
        className="flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-all duration-200 hover:bg-gray-100"
      >
        {showCompleted ? (
          <>
            <CheckCircle2 className="w-5 h-5 text-primary" />
            <span className="text-primary">Показаны все задания</span>
          </>
        ) : (
          <>
            <Circle className="w-5 h-5 text-gray-500" />
            <span className="text-gray-700">Скрыты выполненные</span>
          </>
        )}
      </button>
      <div className="flex-1 text-sm text-gray-500">
        Нажмите, чтобы {showCompleted ? 'скрыть' : 'показать'} выполненные задания
      </div>
    </div>
  )
}
