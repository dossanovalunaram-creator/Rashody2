import { BUDGET_FIELDS } from './budget.js'
import { supabase } from './supabase.js'

const TIMEOUT_MS = 15000

// Переводит строку базы в лимиты для страницы: { food: …, transport: …, … }
function fromRow(row) {
  return Object.fromEntries(BUDGET_FIELDS.map((field) => [field.id, row[`${field.id}_cents`]]))
}

// Переводит лимиты в столбцы базы: { food_cents: …, transport_cents: …, … }
function toRow(budget) {
  return Object.fromEntries(BUDGET_FIELDS.map((field) => [`${field.id}_cents`, budget[field.id]]))
}

// Загружает лимиты; пустой объект — их ещё нет, null — загрузить не получилось
export async function fetchBudget() {
  const { data, error } = await supabase
    .from('budgets')
    .select('food_cents, transport_cents, home_cents, other_cents')
    .limit(1)
    .abortSignal(AbortSignal.timeout(TIMEOUT_MS))

  if (error) {
    return null
  }

  return data.length === 0 ? {} : fromRow(data[0])
}

// Создаёт или заменяет лимиты человека в базе; false — сохранить не получилось
export async function saveBudget(userId, budget) {
  const { error } = await supabase
    .from('budgets')
    .upsert({ user_id: userId, ...toRow(budget) })
    .abortSignal(AbortSignal.timeout(TIMEOUT_MS))

  return !error
}
