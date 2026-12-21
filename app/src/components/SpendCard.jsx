import { formatAmount, formatDate } from '../format.js'

// Карточка одной траты: категория, сумма, дата, комментарий и кнопка «Удалить»
function SpendCard(props) {
  const comment = props.comment ? props.comment.trim() : ''

  return (
    <article className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1.5 rounded-2xl border border-line border-l-4 border-l-burgundy bg-white px-[18px] py-[17px] shadow-[0_12px_32px_rgba(35,52,60,0.07)]">
      <h3 className="m-0 text-base font-bold [overflow-wrap:anywhere]">{props.category}</h3>
      <div className="col-start-2 row-span-3 row-start-1 grid justify-items-end gap-1.5 self-center">
        <p className="m-0 whitespace-nowrap text-[1.05rem] font-extrabold text-burgundy">
          {formatAmount(props.amount)}
        </p>
        <button
          type="button"
          className="min-h-11 cursor-pointer rounded-xl border border-line bg-white px-3 text-[0.86rem] font-bold text-burgundy hover:bg-burgundy-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
          aria-label={`Удалить трату: ${props.category}`}
          onClick={() => props.onDelete(props.id)}
        >
          Удалить
        </button>
      </div>
      <p className="m-0 text-[0.86rem] text-muted-foreground">{formatDate(props.date)}</p>
      {comment !== '' && (
        <p className="m-0 text-[0.86rem] leading-[1.45] text-muted-foreground [overflow-wrap:anywhere]">{comment}</p>
      )}
    </article>
  )
}

export default SpendCard
