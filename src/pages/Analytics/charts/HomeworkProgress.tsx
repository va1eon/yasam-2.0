import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import type { TooltipItem } from 'chart.js'
import { useHomeworkQuery } from '@/shared/api/homework/useHomeworkQuery'
import { ChartWrapper } from './ChartWrapper'

ChartJS.register(ArcElement, Tooltip, Legend)

export const HomeworkProgress = () => {
  const { data: homeworks = [] } = useHomeworkQuery()

  const completed = homeworks.filter(hw => hw.completed).length
  const pending = homeworks.filter(hw => !hw.completed).length

  const data = {
    labels: ['Выполнено', 'В работе'],
    datasets: [
      {
        data: [completed, pending],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
        ],
        borderColor: [
          'rgb(16, 185, 129)',
          'rgb(245, 158, 11)',
        ],
        borderWidth: 2,
      }
    ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          font: {
            size: 14
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        callbacks: {
          label: (context: TooltipItem<'doughnut'>) => {
            const label = context.label || ''
            const value = typeof context.parsed === 'number' ? context.parsed : 0
            const data = context.dataset.data as number[]
            const total = data.reduce((a: number, b: number) => a + b, 0)
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0
            return `${label}: ${value} (${percentage}%)`
          }
        }
      }
    }
  }

  const completionRate = homeworks.length > 0
    ? Math.round((completed / homeworks.length) * 100)
    : 0

  return (
    <ChartWrapper title="Прогресс домашних заданий" subtitle="Статус выполнения домашних заданий"
                  className="flex flex-col items-center justify-center">
      <Doughnut data={data} options={options} />
      <div className="mt-4 text-center">
        <p className="text-3xl font-bold text-primary">{completionRate}%</p>
        <p className="text-sm text-gray-600">выполнено</p>
      </div>
    </ChartWrapper>
  )
}
