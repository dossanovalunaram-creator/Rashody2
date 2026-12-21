import { parseLocalDate } from './format.js'

// Периоды для кнопок над списком; days — сколько дней считая сегодня
export const PERIODS = [
  { id: 'all', label: 'Все' },
  { id: 'day', label: 'Сегодня', days: 1 },
  { id: '7days', label: '7 дней', days: 7 },
  { id: '14days', label: '14 дней', days: 14 },
  { id: 'month', label: 'Месяц' },
]

// Проверяет, что дата вида «2026-12-21» — в текущем календарном месяце
export function isCurrentMonth(value) {
  const date = parseLocalDate(value)
  const today = new Date()

  return date.getFullYear() === today.getFullYear() && date.getMonth() === today.getMonth()
}

// Проверяет, что дата входит в последние days дней, считая сегодня
function isInLastDays(value, days) {
  const date = parseLocalDate(value)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const firstDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() - days + 1)

  return date >= firstDay && date <= today
}

// Проверяет, что дата входит в выбранный период
export function isInPeriod(value, periodId) {
  if (periodId === 'all') {
    return true
  }

  if (periodId === 'month') {
    return isCurrentMonth(value)
  }

  return isInLastDays(value, PERIODS.find((period) => period.id === periodId).days)
}

// Складывает траты текущего месяца в тиынах без потери копеек
export function getMonthTotal(spends) {
  return spends
    .filter((spend) => isCurrentMonth(spend.date))
    .reduce((total, spend) => total + BigInt(spend.amountCents), 0n)
}
