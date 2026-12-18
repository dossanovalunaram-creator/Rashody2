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
    <article className="spend-card">
      <h3 className="spend-card__category">{props.category}</h3>
      <p className="spend-card__amount">{formatAmount(props.amount)}</p>
      {comment !== '' && <p className="spend-card__comment">{comment}</p>}
    </article>
  )
}

export default SpendCard
