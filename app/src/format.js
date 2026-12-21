// Переводит сумму в тиынах в строку вида «9 900,00 ₸» без потери копеек
export function formatAmount(amountCents) {
  const cents = BigInt(amountCents)
  const whole = new Intl.NumberFormat('ru-RU').format(cents / 100n)
  const fraction = String(cents % 100n).padStart(2, '0')

  return `${whole},${fraction} ₸`
}

// Переводит дату вида «2026-12-21» в строку «21.12.2026»
export function formatDate(date) {
  const [year, month, day] = date.split('-')

  return `${day}.${month}.${year}`
}

// Возвращает текущий месяц и год: «декабрь 2026 г.»
export function getCurrentMonthLabel() {
  return new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' }).format(new Date())
}
