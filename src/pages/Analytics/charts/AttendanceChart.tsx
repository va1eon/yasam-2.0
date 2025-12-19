import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import type { TooltipItem } from 'chart.js'
import { ChartWrapper } from './ChartWrapper'

ChartJS.register(ArcElement, Tooltip, Legend)

export const AttendanceChart = () => {
  // Mock data - в реальном приложении это будет из API
  const attended = 45
  const absent = 3
  const late = 2

  const data = {
    labels: ['Присутствовал', 'Отсутствовал', 'Опоздал'],
    datasets: [
      {
        data: [attended, absent, late],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(245, 158, 11, 0.8)',
        ],
        borderColor: [
          'rgb(16, 185, 129)',
          'rgb(239, 68, 68)',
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
          label: (context: TooltipItem<'pie'>) => {
            const label = context.label || ''
            const value = typeof context.parsed === 'number' ? context.parsed : 0
            const data = context.dataset.data as number[]
            const total = data.reduce((a: number, b: number) => a + b, 0)
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0
            return `${label}: ${value} дней (${percentage}%)`
          }
        }
      }
    }
  }

  const total = attended + absent + late
  const attendanceRate = total > 0 ? Math.round((attended / total) * 100) : 0

  return (
    <ChartWrapper title="Посещаемость" subtitle="Статистика посещения занятий за текущую четверть"
                  className="flex flex-col items-center justify-center">
      <Pie data={data} options={options} />
      <div className="mt-4 text-center">
        <p className="text-3xl font-bold text-green-600">{attendanceRate}%</p>
        <p className="text-sm text-gray-600">посещаемость</p>
      </div>
    </ChartWrapper>
  )
}
