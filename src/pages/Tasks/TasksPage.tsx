import { Plus } from 'lucide-react'
import { useTasksUIStore } from '@/shared/store'
import { TitlePage } from '@/components/TitlePage'
import { Button } from '@/components/Button'
import { KanbanBoard } from './KanbanBoard'
import { AddTaskModal } from './AddTaskModal'

export const TasksPage = () => {
  const { isModalOpen, openModal, closeModal } = useTasksUIStore()

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <TitlePage title="Мои задачи" />
        <Button
          leftIcon={<Plus />}
          label="Новая задача"
          onClick={openModal}
          className="bg-primary text-white border-primary hover:bg-secondary"
        />
      </div>

      <KanbanBoard />

      <AddTaskModal
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </>
  )
}
