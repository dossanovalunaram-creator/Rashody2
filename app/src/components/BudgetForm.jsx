import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import FormField from './FormField.jsx'
import { formatCentsForInput, getAmountError, parseAmountToCents } from '../amount.js'
import { BUDGET_FIELDS } from '../budget.js'

// Собирает объект по полям лимитов: { food: …, transport: …, … }
function mapFields(getValue) {
  return Object.fromEntries(BUDGET_FIELDS.map((field) => [field.id, getValue(field.id)]))
}

// Форма лимитов: проверяет четыре суммы и передаёт их через onSave
function BudgetForm(props) {
  const [limits, setLimits] = useState(() => mapFields((id) => formatCentsForInput(props.budget[id])))
  const [errors, setErrors] = useState(() => mapFields(() => ''))

  // Показывает ошибки и ставит курсор в первое неверное поле или сохраняет лимиты
  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = mapFields((id) => getAmountError(limits[id]))
    const firstInvalidField = BUDGET_FIELDS.find((field) => newErrors[field.id] !== '')
    setErrors(newErrors)

    if (firstInvalidField) {
      event.currentTarget.elements[firstInvalidField.id].focus()
    } else {
      props.onSave(mapFields((id) => parseAmountToCents(limits[id])))
    }
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
      {BUDGET_FIELDS.map((field) => (
        <FormField key={field.id} id={`budget-${field.id}`} label={`${field.category}, ₸`} error={errors[field.id]}>
          <Input
            id={`budget-${field.id}`}
            name={field.id}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="0,00"
            value={limits[field.id]}
            onChange={(event) => setLimits({ ...limits, [field.id]: event.target.value })}
            aria-invalid={errors[field.id] !== ''}
            aria-describedby={`budget-${field.id}-error`}
          />
        </FormField>
      ))}
      <Button type="submit" disabled={props.isSaving}>
        {props.isSaving ? 'Сохраняем…' : 'Сохранить лимиты'}
      </Button>
    </form>
  )
}

export default BudgetForm
