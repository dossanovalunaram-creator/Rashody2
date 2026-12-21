import { Button } from '@/components/ui/button'
import { PERIODS } from '../period.js'

// Кнопки периода над списком; выбранная кнопка выделена
function PeriodFilter(props) {
  return (
    <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Показать траты за период">
      {PERIODS.map((period) => (
        <Button
          key={period.id}
          variant={period.id === props.activePeriod ? 'default' : 'outline'}
          aria-pressed={period.id === props.activePeriod}
          onClick={() => props.onChange(period.id)}
        >
          {period.label}
        </Button>
      ))}
    </div>
  )
}

export default PeriodFilter
