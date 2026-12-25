import { supabase } from './supabase.js'

const PAGE_SIZE = 1000
const COPY_SIZE = 500
const TIMEOUT_MS = 15000
const COLUMNS = 'id, amount_cents, category, spent_on, comment, created_at'

// Переводит строку базы в трату для страницы
function fromRow(row) {
  return {
    id: row.id,
    amountCents: row.amount_cents,
    category: row.category,
    date: row.spent_on,
    comment: row.comment,
    createdAt: Date.parse(row.created_at),
  }
}

// Переводит трату в строку базы; чья она, база ставит сама
function toRow(spend) {
  return {
    id: spend.id,
    amount_cents: spend.amountCents,
    category: spend.category,
    spent_on: spend.date,
    comment: spend.comment,
    created_at: new Date(spend.createdAt).toISOString(),
  }
}

// Загружает часть списка, новые сверху; lastRow — последняя строка прошлой части
function fetchPage(lastRow) {
  let query = supabase
    .from('spends')
    .select(COLUMNS)
    .order('created_at', { ascending: false })
    .order('id')
    .limit(PAGE_SIZE)
    .abortSignal(AbortSignal.timeout(TIMEOUT_MS))

  if (lastRow) {
    const time = `"${lastRow.created_at}"`
    query = query.or(`created_at.lt.${time},and(created_at.eq.${time},id.gt.${lastRow.id})`)
  }

  return query
}

// Загружает все траты человека частями; null — загрузить не получилось
export async function fetchSpends() {
  const rows = []
  let hasMore = true

  while (hasMore) {
    const { data, error } = await fetchPage(rows.at(-1))

    if (error) {
      return null
    }

    rows.push(...data)
    hasMore = data.length === PAGE_SIZE
  }

  return rows.map(fromRow)
}

// Сохраняет трату в базе; повтор с тем же id не создаёт вторую. false — ошибка
export async function saveSpend(spend) {
  const { error } = await supabase
    .from('spends')
    .upsert(toRow(spend))
    .abortSignal(AbortSignal.timeout(TIMEOUT_MS))

  return !error
}

// Удаляет трату из базы; false — удалить не получилось
export async function removeSpend(id) {
  const { error } = await supabase
    .from('spends')
    .delete()
    .eq('id', id)
    .abortSignal(AbortSignal.timeout(TIMEOUT_MS))

  return !error
}

// Копирует траты из браузера в базу частями; уже скопированные пропускает
export async function copySpends(spends) {
  let isCopied = true

  for (let start = 0; isCopied && start < spends.length; start += COPY_SIZE) {
    const { error } = await supabase
      .from('spends')
      .upsert(spends.slice(start, start + COPY_SIZE).map(toRow), { ignoreDuplicates: true })
      .abortSignal(AbortSignal.timeout(TIMEOUT_MS))

    isCopied = !error
  }

  return isCopied
}
