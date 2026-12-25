import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import FormField from './FormField.jsx'
import { getAmountError, parseAmountToCents } from '../amount.js'
import { CATEGORIES } from '../categories.js'
import { getTodayValue, parseLocalDate } from '../format.js'

// Возвращает тексты ошибок для полей траты; пустая строка — ошибки нет
function getErrors(amount, category, date) {
  return {
    amount: getAmountError(amount),
    category: CATEGORIES.includes(category) ? '' : 'Выберите категорию.',
    date: parseLocalDate(date) !== null ? '' : 'Укажите корректную дату.',
  }
}

// Форма новой траты: проверяет поля и передаёт трату в App через onAdd
function SpendForm(props) {
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [date, setDate] = useState(getTodayValue)
  const [comment, setComment] = useState('')
  const [errors, setErrors] = useState({ amount: '', category: '', date: '' })

  // Показывает ошибки и ставит курсор в первое неверное поле или добавляет трату
  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = getErrors(amount, category, date)
    const firstInvalidField = Object.keys(newErrors).find((field) => newErrors[field] !== '')
    setErrors(newErrors)

    if (firstInvalidField) {
      event.currentTarget.elements[firstInvalidField].focus()
    } else {
      props.onAdd({
        amountCents: parseAmountToCents(amount),
        category,
        date,
        comment: comment.trim(),
      })
    }
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
      <FormField id="spend-amount" label="Сумма, ₸" error={errors.amount}>
        <Input
          id="spend-amount"
          name="amount"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0,00"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          aria-invalid={errors.amount !== ''}
          aria-describedby="spend-amount-error"
        />
      </FormField>
      <FormField id="spend-category" label="Категория" error={errors.category}>
        <select
          id="spend-category"
          name="category"
          className="h-11 w-full rounded-lg border border-input bg-transparent px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-invalid={errors.category !== ''}
          aria-describedby="spend-category-error"
        >
          <option value="">Выберите категорию</option>
          {CATEGORIES.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
      </FormField>
      <FormField id="spend-date" label="Дата" error={errors.date}>
        <Input
          id="spend-date"
          name="date"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          aria-invalid={errors.date !== ''}
          aria-describedby="spend-date-error"
        />
      </FormField>
      <FormField id="spend-comment" label="Комментарий (необязательно)" error="">
        <Input
          id="spend-comment"
          name="comment"
          type="text"
          maxLength={200}
          autoComplete="off"
          placeholder="Например, продукты на неделю"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
      </FormField>
      <Button type="submit" disabled={props.isSaving}>{props.isSaving ? 'Сохраняем…' : 'Добавить'}</Button>
    </form>
  )
}

export default SpendForm
