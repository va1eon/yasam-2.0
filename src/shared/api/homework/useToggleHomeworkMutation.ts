import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toggleHomeworkStatus } from '@/shared/api/homework/homeworkApi'

export const useToggleHomeworkMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ homeworkId, completed }: { homeworkId: string; completed: boolean }) =>
      toggleHomeworkStatus(homeworkId, completed),
    onSuccess: () => {
      // Обновляем кеш домашних заданий
      queryClient.invalidateQueries({ queryKey: ['homework'] })
    },
    onError: (error) => {
      console.error('Failed to toggle homework status:', error)
    }
  })
}
