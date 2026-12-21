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

// Возвращает сегодняшнюю дату вида «2026-12-21» для поля даты
export function getTodayValue() {
  const today = new Date()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${today.getFullYear()}-${month}-${day}`
}

// Переводит текст «2026-12-21» в дату; если такого дня нет — null
export function parseLocalDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return null
  }

  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  const isSameDay =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day

  return isSameDay ? date : null
}
