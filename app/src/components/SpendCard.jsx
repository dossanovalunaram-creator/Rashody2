import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import DeleteSpendDialog from './DeleteSpendDialog.jsx'
import { formatAmount, formatDate } from '../format.js'

// Карточка одной траты: категория, сумма, дата, комментарий и кнопка «Удалить»
function SpendCard(props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-bold">{props.category}</CardTitle>
        <CardAction className="text-lg font-extrabold whitespace-nowrap">
          {formatAmount(props.amountCents)}
        </CardAction>
      </CardHeader>
      <CardContent className="flex items-end justify-between gap-4">
        <div className="grid gap-1 text-muted-foreground">
          <time dateTime={props.date}>{formatDate(props.date)}</time>
          {props.comment !== '' && <p className="[overflow-wrap:anywhere]">{props.comment}</p>}
        </div>
        <DeleteSpendDialog
          amount={formatAmount(props.amountCents)}
          category={props.category}
          date={formatDate(props.date)}
          onDelete={props.onDelete}
        />
      </CardContent>
    </Card>
  )
}

export default SpendCard
