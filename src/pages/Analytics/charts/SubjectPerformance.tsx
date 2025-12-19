import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import type { TooltipItem } from 'chart.js'
import { useGradesQuery } from '@/shared/api/grades/useGradesQuery'
import { useGradesUIStore } from '@/shared/store'
import { ChartWrapper } from './ChartWrapper'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

export const SubjectPerformance = () => {
  const { selectedQuarter } = useGradesUIStore()
  const { data: grades = [] } = useGradesQuery(selectedQuarter)

  // Группируем оценки по предметам и находим средний балл
  const subjectAverages = grades.reduce((acc: Record<string, number[]>, grade) => {
    if (!acc[grade.subject]) {
      acc[grade.subject] = []
    }
    acc[grade.subject].push(grade.value)
    return acc
  }, {})

  const subjects = Object.keys(subjectAverages)
  const averages = subjects.map(subject => {
    const values = subjectAverages[subject]
    return values.reduce((sum, val) => sum + val, 0) / values.length
  })

  const data = {
    labels: subjects,
    datasets: [
      {
        label: 'Средний балл',
        data: averages,
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(236, 72, 153, 0.8)',
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(16, 185, 129)',
          'rgb(245, 158, 11)',
          'rgb(239, 68, 68)',
          'rgb(139, 92, 246)',
          'rgb(236, 72, 153)',
        ],
        borderWidth: 2,
        borderRadius: 6,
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
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        displayColors: false,
        callbacks: {
          label: (context: TooltipItem<'bar'>) => {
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
    <ChartWrapper title="Успеваемость по предметам" subtitle="Средний балл по каждому предмету (1 четверть)">
      <Bar data={data} options={options} />
    </ChartWrapper>
  )
}
