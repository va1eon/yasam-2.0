import { create } from 'zustand'
import type { Task } from '../types'

type TasksUIState = {
  // Модальное окно добавления/редактирования задачи
  isModalOpen: boolean
  editingTaskId: string | null
  openModal: () => void
  openEditModal: (taskId: string) => void
  closeModal: () => void
  
  // Активная задача для drag & drop
  activeTask: Task | null
  setActiveTask: (task: Task | null) => void
  
  // Форма добавления/редактирования задачи
  formData: {
    title: string
    description: string
    priority: Task['priority'] | undefined
    dueDate: string
  }
  setFormTitle: (title: string) => void
  setFormDescription: (description: string) => void
  setFormPriority: (priority: Task['priority'] | undefined) => void
  setFormDueDate: (dueDate: string) => void
  setFormData: (data: Partial<TasksUIState['formData']>) => void
  loadTaskData: (task: Task) => void
  resetForm: () => void
}

const initialFormData = {
  title: '',
  description: '',
  priority: undefined,
  dueDate: ''
}

export const useTasksUIStore = create<TasksUIState>(set => ({
  isModalOpen: false,
  editingTaskId: null,
  openModal: () => set({ isModalOpen: true, editingTaskId: null }),
  openEditModal: (taskId: string) => set({ isModalOpen: true, editingTaskId: taskId }),
  closeModal: () => set({ isModalOpen: false, editingTaskId: null }),
  
  activeTask: null,
  setActiveTask: task => set({ activeTask: task }),
  
  formData: initialFormData,
  setFormTitle: title => set(state => ({ 
    formData: { ...state.formData, title } 
  })),
  setFormDescription: description => set(state => ({ 
    formData: { ...state.formData, description } 
  })),
  setFormPriority: priority => set(state => ({ 
    formData: { ...state.formData, priority } 
  })),
  setFormDueDate: dueDate => set(state => ({ 
    formData: { ...state.formData, dueDate } 
  })),
  setFormData: data => set(state => ({
    formData: { ...state.formData, ...data }
  })),
  loadTaskData: (task: Task) => set({
    formData: {
      title: task.title,
      description: task.description || '',
      priority: task.priority,
      dueDate: task.dueDate || ''
    }
  }),
  resetForm: () => set({ formData: initialFormData })
}))
