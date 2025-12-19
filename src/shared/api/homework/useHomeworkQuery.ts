import { useQuery } from '@tanstack/react-query'
import { fetchHomework } from '@/shared/api/homework/homeworkApi'

export const useHomeworkQuery = () => {
  return useQuery({
    queryKey: ['homework'],
    queryFn: fetchHomework
  })
}