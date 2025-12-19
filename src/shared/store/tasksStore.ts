import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Task, TaskStatus } from '../types'

type TasksState = {
  tasks: Task[]
  addTask: (title: string, description?: string, priority?: Task['priority']) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  moveTask: (id: string, status: TaskStatus) => void
  removeTask: (id: string) => void
}

export const useTasksStore = create<TasksState>()(
  persist(set => ({
      tasks: [],
      
      addTask: (title, description, priority) => set(state => ({
        tasks: [
          ...state.tasks,
          {
            id: crypto.randomUUID(),
            title,
            description,
            status: 'todo' as TaskStatus,
            priority,
            createdAt: new Date().toISOString()
          }
        ],
      })),

      updateTask: (id, updates) => set(state => ({
        tasks: state.tasks.map(task =>
          task.id === id
            ? { ...task, ...updates }
            : task
        )
      })),

      moveTask: (id, status) => set(state => ({
        tasks: state.tasks.map(task =>
          task.id === id
            ? { ...task, status }
            : task
        )
      })),

      removeTask: id => set(state => ({
        tasks: state.tasks.filter(task => task.id !== id)
      })),
    }),
    {
      name: 'task-storage'
    })
)

