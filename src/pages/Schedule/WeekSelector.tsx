import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react'
import { useScheduleStore } from '@/shared/store'
import { Button } from '@/components/Button'

export const WeekSelector = () => {
  const {selectedWeek, setWeek} = useScheduleStore()

  return (
    <div className="mb-6 flex items-center md:flex-row md:justify-between gap-3 flex-col justify-center">
      <div className="flex items-center gap-3">
        {/* Кнопка назад */}
        <Button
          onClick={() => setWeek(selectedWeek - 1)}
          disabled={selectedWeek === 1}
          leftIcon={<ChevronLeft className="w-6 h-6" />}
          title="Предыдущая неделя"
          bordered
        />

        {/* Индикатор недели */}
        <div
          className="flex items-center gap-3 px-2 py-2.5 bg-primary text-white rounded-xl shadow-lg min-w-[200px] justify-center">
          <Calendar className="w-5 h-5" />
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium opacity-90">Неделя</span>
            <span className="text-2xl font-bold">{selectedWeek}</span>
          </div>
        </div>

        {/* Кнопка вперед */}
        <Button
          onClick={() => setWeek(selectedWeek + 1)}
          leftIcon={<ChevronRight className="w-6 h-6" />}
          title="Следующая неделя"
          bordered
        />
      </div>

      {/* Быстрый переход к текущей неделе */}
      {selectedWeek !== 1 && (
        <Button
          onClick={() => setWeek(1)}
          label="Текущая"
          bordered
        />
      )}
    </div>
  )
}
