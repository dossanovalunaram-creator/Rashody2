import { CATEGORIES } from './categories.js'
import { parseLocalDate } from './format.js'

const SPENDS_KEY = 'rashody.expenses.v1'

// Проверяет, что сохранённая трата целая и её можно показать
function isStoredSpend(spend) {
  return Boolean(
    spend &&
      typeof spend.id === 'string' &&
      Number.isSafeInteger(spend.amountCents) &&
      spend.amountCents > 0 &&
      CATEGORIES.includes(spend.category) &&
      parseLocalDate(spend.date) !== null &&
      typeof spend.comment === 'string' &&
      spend.comment.length <= 200 &&
      Number.isFinite(spend.createdAt),
  )
}

// Читает траты из браузера; hasError — хранилище не открылось или испорчено
export function loadSpends() {
  try {
    const parsedValue = JSON.parse(localStorage.getItem(SPENDS_KEY) ?? '[]')

    return { spends: Array.isArray(parsedValue) ? parsedValue.filter(isStoredSpend) : [], hasError: false }
  } catch {
    return { spends: [], hasError: true }
  }
}

// Сохраняет траты в браузере; возвращает false, если браузер не разрешил
export function saveSpends(spends) {
  try {
    localStorage.setItem(SPENDS_KEY, JSON.stringify(spends))

    return true
  } catch {
    return false
  }
}
