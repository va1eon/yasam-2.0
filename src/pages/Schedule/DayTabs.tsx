import type { WeekDay } from '@/shared/types'
import { useScheduleStore } from '@/shared/store'

const days: { label: string, fullName: string, value: WeekDay }[] = [
  {label: 'ПН', fullName: 'Понедельник', value: 'Monday'},
  {label: 'ВТ', fullName: 'Вторник', value: 'Tuesday'},
  {label: 'СР', fullName: 'Среда', value: 'Wednesday'},
  {label: 'ЧТ', fullName: 'Четверг', value: 'Thursday'},
  {label: 'ПТ', fullName: 'Пятница', value: 'Friday'},
]

export const DayTabs = () => {
  const {selectedDay, setDay} = useScheduleStore()

  // Получаем текущий день недели
  const currentDayIndex = new Date().getDay()
  const adjustedDayIndex = currentDayIndex === 0 ? 6 : currentDayIndex - 1 // Понедельник = 0

  return (
    <div className="mb-6">
      {/* Мобильная версия - выпадающий список */}
      <div className="md:hidden">
        <select
          value={selectedDay}
          onChange={(e) => setDay(e.target.value as WeekDay)}
          className="w-full px-4 py-3 text-lg font-semibold border-2 border-primary rounded-lg bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
        >
          {days.map(({fullName, value}) => (
            <option key={value} value={value}>
              {fullName}
            </option>
          ))}
        </select>
      </div>

      {/* Десктопная версия - табы */}
      <div className="hidden md:flex gap-7 p-2 bg-gray-100 rounded-xl shadow-inner">
        {days.map(({label, fullName, value}, index) => {
          const isSelected = selectedDay === value
          const isToday = index === adjustedDayIndex
          
          return (
            <button
              key={value}
              onClick={() => setDay(value)}
              className={`
                flex-1 px-4 py-3 rounded-lg font-bold text-sm transition-all duration-200
                ${isSelected 
                  ? 'bg-primary text-white shadow-lg' 
                  : 'bg-white text-gray-700 hover:bg-secondary hover:text-white hover:shadow-md hover:scale-105'
                }
                ${isToday && !isSelected ? 'ring-2 ring-primary/30' : ''}
                relative overflow-hidden group
              `}
              title={fullName}
            >
              
              <div className="relative">
                <div className="text-lg">{label}</div>
                {isToday && (
                  <div className={`text-xs mt-0.5 ${isSelected ? 'text-white/80' : 'text-primary'}`}>
                    Сегодня
                  </div>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
