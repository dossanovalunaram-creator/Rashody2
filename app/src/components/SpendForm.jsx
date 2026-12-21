import { useState } from 'react'

const MAX_AMOUNT = 999999999.99
const inputClass =
  'min-h-11 w-full rounded-xl border border-line bg-white px-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy aria-invalid:border-burgundy'
const errorClass = 'm-0 text-[0.86rem] font-bold text-burgundy'

// Возвращает текст ошибки для категории или пустую строку
function getCategoryError(category) {
  return category.trim() === '' ? 'Введите категорию.' : ''
}

// Переводит текст суммы в число: запятая и точка равноценны
function parseAmount(text) {
  return Number(text.trim().replace(',', '.'))
}

// Возвращает текст ошибки для суммы или пустую строку
function getAmountError(text) {
  const amount = parseAmount(text)
  const hasValidFormat = /^\d+([.,]\d{1,2})?$/.test(text.trim())

  if (!hasValidFormat || Number.isNaN(amount) || amount <= 0) {
    return 'Введите сумму больше нуля, не более двух знаков после запятой.'
  }

  return amount > MAX_AMOUNT ? 'Сумма слишком большая: не больше 999 999 999,99 ₸.' : ''
}

// Форма «Добавить трату»: проверяет поля и передаёт трату в App через onAdd
function SpendForm(props) {
  const [category, setCategory] = useState('')
  const [amount, setAmount] = useState('')
  const [comment, setComment] = useState('')
  const [errors, setErrors] = useState({ category: '', amount: '' })

  // Проверяет поля: показывает ошибки или добавляет трату и очищает форму
  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = {
      category: getCategoryError(category),
      amount: getAmountError(amount),
    }
    setErrors(newErrors)

    if (newErrors.category !== '') {
      event.currentTarget.elements.category.focus()
    } else if (newErrors.amount !== '') {
      event.currentTarget.elements.amount.focus()
    } else {
      props.onAdd({
        category: category.trim(),
        amount: parseAmount(amount),
        comment: comment.trim(),
      })
      setCategory('')
      setAmount('')
      setComment('')
    }
  }

  return (
    <form
      className="mb-5 grid gap-4 rounded-2xl border border-line bg-white px-[18px] py-[17px] shadow-[0_12px_32px_rgba(35,52,60,0.07)]"
      onSubmit={handleSubmit}
      noValidate
    >
      <h2 className="m-0 text-[1.2rem] font-extrabold">Добавить трату</h2>
      <div className="grid gap-1.5">
        <label className="font-bold" htmlFor="spend-category">Категория</label>
        <input
          id="spend-category"
          name="category"
          type="text"
          autoComplete="off"
          className={inputClass}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-invalid={errors.category !== ''}
          aria-describedby="spend-category-error"
        />
        <p id="spend-category-error" className={errorClass}>{errors.category}</p>
      </div>
      <div className="grid gap-1.5">
        <label className="font-bold" htmlFor="spend-amount">Сумма, ₸</label>
        <input
          id="spend-amount"
          name="amount"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0,00"
          className={inputClass}
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          aria-invalid={errors.amount !== ''}
          aria-describedby="spend-amount-error"
        />
        <p id="spend-amount-error" className={errorClass}>{errors.amount}</p>
      </div>
      <div className="grid gap-1.5">
        <label className="font-bold" htmlFor="spend-comment">
          Комментарий <span className="font-normal text-muted-foreground">(необязательно)</span>
        </label>
        <input
          id="spend-comment"
          name="comment"
          type="text"
          autoComplete="off"
          maxLength={200}
          className={inputClass}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
      </div>
      <button
        type="submit"
        className="min-h-11 cursor-pointer rounded-xl bg-burgundy px-4 font-bold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
      >
        Добавить
      </button>
    </form>
  )
}

export default SpendForm
