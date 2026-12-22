import { BUDGET_FIELDS } from './budget.js'
import { CATEGORIES } from './categories.js'
import { parseLocalDate } from './format.js'

const SPENDS_KEY = 'rashody.expenses.v1'
const BUDGET_KEY = 'rashody.budget.v1'

// Записывает значение в браузер; возвращает false, если браузер не разрешил
function saveValue(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))

    return true
  } catch {
    return false
  }
}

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
  return saveValue(SPENDS_KEY, spends)
}

// Читает лимиты из браузера; если их нет или они испорчены — пустой объект
export function loadBudget() {
  try {
    const budget = JSON.parse(localStorage.getItem(BUDGET_KEY) ?? 'null')
    const isValid = BUDGET_FIELDS.every(
      (field) => Number.isSafeInteger(budget?.[field.id]) && budget[field.id] > 0,
    )

    return { budget: isValid ? budget : {}, hasError: false }
  } catch {
    return { budget: {}, hasError: true }
  }
}

// Сохраняет лимиты в браузере; возвращает false, если браузер не разрешил
export function saveBudget(budget) {
  return saveValue(BUDGET_KEY, budget)
}
