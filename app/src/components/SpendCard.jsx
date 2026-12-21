import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatAmount, formatDate } from '../format.js'

// Карточка одной траты: категория, сумма, дата и комментарий
function SpendCard(props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-bold">{props.category}</CardTitle>
        <CardAction className="text-lg font-extrabold whitespace-nowrap">
          {formatAmount(props.amountCents)}
        </CardAction>
      </CardHeader>
      <CardContent className="grid gap-1 text-muted-foreground">
        <time dateTime={props.date}>{formatDate(props.date)}</time>
        {props.comment !== '' && <p className="[overflow-wrap:anywhere]">{props.comment}</p>}
      </CardContent>
    </Card>
  )
}

export default SpendCard
