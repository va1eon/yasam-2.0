import { Button } from '@/components/Button'

type ExamFiltersProps = {
  filter: 'all' | 'exam' | 'test' | 'control'
  onFilterChange: (filter: 'all' | 'exam' | 'test' | 'control') => void
}

export const ExamFilters = ({ filter, onFilterChange }: ExamFiltersProps) => {
  const filters: { value: 'all' | 'exam' | 'test' | 'control'; label: string }[] = [
    { value: 'all', label: 'Все' },
    { value: 'exam', label: 'Экзамены' },
    { value: 'test', label: 'Тесты' },
    { value: 'control', label: 'Контрольные' }
  ]

  return (
    <div className="flex gap-2 flex-wrap">
      {filters.map(({ value, label }) => (
        <Button
          key={value}
          label={label}
          onClick={() => onFilterChange(value)}
          className={filter === value ? 'active' : null}
        />
      ))}
    </div>
  )
}
