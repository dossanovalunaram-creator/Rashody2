import { Card, CardContent } from '@/components/ui/card'
import { formatAmount } from '../format.js'

// Карточка показателя: подпись, сумма и пояснение
function SummaryCard(props) {
  return (
    <Card>
      <CardContent className="grid gap-1">
        <p className="font-semibold">{props.label}</p>
        <p className="text-2xl font-extrabold [overflow-wrap:anywhere]">{formatAmount(props.amountCents)}</p>
        <p className="text-muted-foreground">{props.note}</p>
      </CardContent>
    </Card>
  )
}

export default SummaryCard
