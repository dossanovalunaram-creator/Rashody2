import { getMonthTotal } from './period.js'

// Поля лимитов: id — имя в хранилище, category — категория трат
export const BUDGET_FIELDS = [
  { id: 'food', category: 'Еда' },
  { id: 'transport', category: 'Транспорт' },
  { id: 'home', category: 'Дом' },
  { id: 'other', category: 'Другое' },
]

// Складывает лимиты всех категорий в тиынах
export function getBudgetTotal(budget) {
  return BUDGET_FIELDS.reduce((total, field) => total + BigInt(budget[field.id] ?? 0), 0n)
}

// Сравнивает траты с лимитом: подпись, сумма остатка или перерасхода и процент
export function getBalance(limitCents, spentCents) {
  const isOver = spentCents > limitCents

  return {
    isOver,
    label: isOver ? 'Перерасход' : 'Осталось',
    amountCents: isOver ? spentCents - limitCents : limitCents - spentCents,
    percent: limitCents > 0n ? (spentCents * 100n + limitCents / 2n) / limitCents : 0n,
  }
}

// Считает траты категории за текущий месяц
export function getCategorySpent(spends, category) {
  return getMonthTotal(spends.filter((spend) => spend.category === category))
}
