// Переводит сумму в тенге в строку вида «9 900,00 ₸»
function formatAmount(amount) {
  const formatted = new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)

  return `${formatted} ₸`
}

// Карточка одной траты: категория, сумма и комментарий
function SpendCard(props) {
  const comment = props.comment ? props.comment.trim() : ''

  return (
    <article className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1.5 rounded-2xl border border-line border-l-4 border-l-burgundy bg-white px-[18px] py-[17px] shadow-[0_12px_32px_rgba(35,52,60,0.07)]">
      <h3 className="m-0 text-base font-bold">{props.category}</h3>
      <p className="col-start-2 row-span-2 row-start-1 m-0 self-center whitespace-nowrap text-[1.05rem] font-extrabold text-burgundy">
        {formatAmount(props.amount)}
      </p>
      {comment !== '' && (
        <p className="m-0 text-[0.86rem] leading-[1.45] text-muted [overflow-wrap:anywhere]">{comment}</p>
      )}
    </article>
  )
}

export default SpendCard
