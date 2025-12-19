import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import type { TooltipItem } from 'chart.js'
import { useGradesQuery } from '@/shared/api/grades/useGradesQuery'
import { ChartWrapper } from './ChartWrapper'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

export const GradesChart = () => {
  const { data: gradesQ1 = [] } = useGradesQuery(1)
  const { data: gradesQ2 = [] } = useGradesQuery(2)
  const { data: gradesQ3 = [] } = useGradesQuery(3)
  const { data: gradesQ4 = [] } = useGradesQuery(4)

  const calculateAverage = (grades: typeof gradesQ1) => {
    if (grades.length === 0) return 0
    return grades.reduce((sum, g) => sum + g.value, 0) / grades.length
  }

  const data = {
    labels: ['1 четверть', '2 четверть', '3 четверть', '4 четверть'],
    datasets: [
      {
        label: 'Средний балл',
        data: [
          calculateAverage(gradesQ1),
          calculateAverage(gradesQ2),
          calculateAverage(gradesQ3),
          calculateAverage(gradesQ4)
        ],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointBackgroundColor: 'rgb(59, 130, 246)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      }
    ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        displayColors: false,
        callbacks: {
          label: (context: TooltipItem<'line'>) => {
            const value = context.parsed.y ?? 0
            return `Средний балл: ${value.toFixed(2)}`
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 5,
        ticks: {
          stepSize: 1
        }
      }
    }
  }

  return (
    <ChartWrapper title="Динамика успеваемости" subtitle="Средний балл по четвертям">
      <Line data={data} options={options} />
    </ChartWrapper>
  )
}
