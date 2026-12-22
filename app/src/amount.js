import { formatAmount } from './format.js'

const AMOUNT_PATTERN = /^\d+([.,]\d{1,2})?$/

// Переводит текст «1250,5» в тиыны (125050); если сумма не подходит — null
export function parseAmountToCents(text) {
  const trimmed = text.trim()

  if (!AMOUNT_PATTERN.test(trimmed)) {
    return null
  }

  const [whole, fraction = ''] = trimmed.split(/[.,]/)
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'))

  return Number.isSafeInteger(cents) && cents > 0 ? cents : null
}

// Возвращает текст ошибки для суммы или пустую строку, если сумма подходит
export function getAmountError(text) {
  if (parseAmountToCents(text) !== null) {
    return ''
  }

  const trimmed = text.trim()
  const isTooLarge = AMOUNT_PATTERN.test(trimmed) && /[1-9]/.test(trimmed)

  return isTooLarge
    ? `Сумма слишком большая: не больше ${formatAmount(Number.MAX_SAFE_INTEGER)}.`
    : 'Введите сумму больше нуля, не более двух знаков после запятой.'
}

// Переводит тиыны в текст для поля: 1000000 → «10000», 125050 → «1250,50»
export function formatCentsForInput(amountCents) {
  if (!Number.isSafeInteger(amountCents)) {
    return ''
  }

  const whole = Math.floor(amountCents / 100)
  const fraction = amountCents % 100

  return fraction === 0 ? String(whole) : `${whole},${String(fraction).padStart(2, '0')}`
}
