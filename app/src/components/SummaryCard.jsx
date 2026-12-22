import { Card, CardContent } from '@/components/ui/card'
import { formatAmount } from '../format.js'

// Карточка показателя: подпись, сумма и пояснение; isWarning — красным
function SummaryCard(props) {
  return (
    <Card>
      <CardContent className="grid gap-1">
        <p className="font-semibold">{props.label}</p>
        <p className={`text-2xl font-extrabold [overflow-wrap:anywhere] sm:text-xl ${props.isWarning ? 'text-destructive' : ''}`}>
          {formatAmount(props.amountCents)}
        </p>
        <p className="text-muted-foreground">{props.note}</p>
      </CardContent>
    </Card>
  )
}

export default SummaryCard
