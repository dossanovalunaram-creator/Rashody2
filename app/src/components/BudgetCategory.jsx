import { Badge } from '@/components/ui/badge'
import { getBalance } from '../budget.js'
import { formatAmount } from '../format.js'

// Бюджет одной категории: лимит, траты, остаток или перерасход и полоса
function BudgetCategory(props) {
  const balance = getBalance(props.limitCents, props.spentCents)
  const barPercent = balance.percent > 100n ? 100 : Number(balance.percent)

  return (
    <li className="grid gap-2 border-t pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-bold">{props.category}</h3>
        <Badge variant={balance.isOver ? 'destructive' : 'secondary'}>
          Использовано {String(balance.percent)}%
        </Badge>
      </div>
      <dl className="grid gap-1 [&>div]:flex [&>div]:flex-wrap [&>div]:justify-between [&>div]:gap-x-4 [&_dd]:font-semibold">
        <div><dt>Лимит</dt><dd>{formatAmount(props.limitCents)}</dd></div>
        <div><dt>Потрачено</dt><dd>{formatAmount(props.spentCents)}</dd></div>
        <div className={balance.isOver ? 'text-destructive' : ''}>
          <dt>{balance.label}</dt><dd>{formatAmount(balance.amountCents)}</dd>
        </div>
      </dl>
      <div
        className="h-2 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-label={`Использование лимита: ${props.category}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={barPercent}
      >
        <div
          className={`h-full rounded-full ${balance.isOver ? 'bg-destructive' : 'bg-primary'}`}
          style={{ width: `${barPercent}%` }}
        />
      </div>
    </li>
  )
}

export default BudgetCategory
