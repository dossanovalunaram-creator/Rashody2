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

  // Открывает или закрывает окно и убирает старую ошибку
  function handleOpenChange(nextIsOpen) {
    setIsOpen(nextIsOpen)
    setError('')
  }

  // Передаёт трату в App; закрывает окно, если трата сохранилась
  function handleAdd(spend) {
    if (props.onAdd(spend)) {
      handleOpenChange(false)
    } else {
      setError('Трата не сохранена. Разрешите браузеру хранить данные и попробуйте снова.')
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
        <SpendForm onAdd={handleAdd} />
        {error !== '' && <p className="text-sm text-destructive" role="alert">{error}</p>}
      </DialogContent>
    </Dialog>
  )
}

export default AddSpendDialog
