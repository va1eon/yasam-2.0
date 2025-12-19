import { useQuery } from '@tanstack/react-query'
import type { Quarter } from '@/shared/types'
import { fetchGrades } from './gradesApi'

export const useGradesQuery = (quarter: Quarter) => {
  return useQuery({
    queryKey: ['grades', quarter],
    queryFn: () => fetchGrades(quarter)
  })
}
