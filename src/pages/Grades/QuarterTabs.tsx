import type { Quarter } from '@/shared/types'
import { Button } from '@/components/Button'

const quarters: Quarter[] = [1, 2, 3, 4]

type QuarterTabsProps = {
  onChange: (q: Quarter) => void
  quarter: Quarter
}

export const QuarterTabs = (props: QuarterTabsProps) => {
  const { onChange, quarter } = props

  return (
    <div className="flex gap-3 mb-6">
      {quarters.map(q => (
        <Button
          key={q}
          className={quarter === q ? 'active' : null}
          onClick={() => onChange(q)}
          label={`${q} четверть`}
        />
      ))}
    </div>
  )
}
