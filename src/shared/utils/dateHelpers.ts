import type { WeekDay } from '@/shared/types'

/**
 * Get current day of week as WeekDay type
 */
export const getCurrentWeekDay = (): WeekDay => {
  const dayIndex = new Date().getDay()
  const days: WeekDay[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
  
  // Sunday = 0, Monday = 1, ..., Saturday = 6
  // Convert to our format (Monday = 0, ..., Friday = 4)
  if (dayIndex === 0 || dayIndex === 6) {
    // Weekend - default to Monday
    return 'Monday'
  }
  
  return days[dayIndex - 1]
}

/**
 * Format date string to readable format
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long'
  })
}

/**
 * Check if date is today
 */
export const isToday = (dateString: string): boolean => {
  const date = new Date(dateString)
  const today = new Date()
  
  return date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
}

/**
 * Check if date is overdue
 */
export const isOverdue = (dateString: string): boolean => {
  const date = new Date(dateString)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  return date < today
}

/**
 * Get days until date
 */
export const getDaysUntil = (dateString: string): number => {
  const date = new Date(dateString)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  date.setHours(0, 0, 0, 0)
  
  const diffTime = date.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  return diffDays
}
