// Переводит сумму в тенге в строку вида «9 900,00 ₸»
export function formatAmount(amount) {
  const formatted = new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)

  return `${formatted} ₸`
}

// Переводит дату в строку вида «21.12.2026»
export function formatDate(date) {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}
