import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import BudgetForm from './BudgetForm.jsx'

// Кнопка «Настроить лимиты» и окно с формой лимитов
function BudgetDialog(props) {
  const [isOpen, setIsOpen] = useState(false)
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  // Открывает или закрывает окно и убирает старую ошибку; ждёт конца сохранения
  function handleOpenChange(nextIsOpen) {
    if (!isSaving) {
      setIsOpen(nextIsOpen)
      setError('')
    }
  }

  // Передаёт лимиты в App; закрывает окно, если они сохранились
  async function handleSave(budget) {
    setIsSaving(true)
    setError('')
    const isSaved = await props.onSave(budget)
    setIsSaving(false)

    if (isSaved) {
      setIsOpen(false)
    } else {
      setError('Лимиты не сохранены. Проверьте интернет и попробуйте снова.')
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline">Настроить лимиты</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Лимиты на месяц</DialogTitle>
          <DialogDescription>Укажите сумму для каждой категории.</DialogDescription>
        </DialogHeader>
        <BudgetForm budget={props.budget} isSaving={isSaving} onSave={handleSave} />
        {error !== '' && <p className="text-sm text-destructive" role="alert">{error}</p>}
      </DialogContent>
    </Dialog>
  )
}

export default BudgetDialog
