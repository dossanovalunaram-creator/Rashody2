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
import SpendForm from './SpendForm.jsx'

// Кнопка «Добавить трату» и окно с формой новой траты
function AddSpendDialog(props) {
  const [isOpen, setIsOpen] = useState(false)
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [spendId, setSpendId] = useState('')

  // Открывает или закрывает окно и готовит номер новой траты; ждёт конца сохранения
  function handleOpenChange(nextIsOpen) {
    if (!isSaving) {
      setIsOpen(nextIsOpen)
      setError('')
      setSpendId(crypto.randomUUID())
    }
  }

  // Передаёт трату в App; закрывает окно, если трата сохранилась
  async function handleAdd(spend) {
    setIsSaving(true)
    setError('')
    const isSaved = await props.onAdd({ ...spend, id: spendId })
    setIsSaving(false)

    if (isSaved) {
      setIsOpen(false)
    } else {
      setError('Трата не сохранена. Проверьте интернет и попробуйте снова.')
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="xl" className="w-full sm:w-auto">Добавить трату</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Новая трата</DialogTitle>
          <DialogDescription>Заполните сумму, категорию и дату.</DialogDescription>
        </DialogHeader>
        <SpendForm isSaving={isSaving} onAdd={handleAdd} />
        {error !== '' && <p className="text-sm text-destructive" role="alert">{error}</p>}
      </DialogContent>
    </Dialog>
  )
}

export default AddSpendDialog
