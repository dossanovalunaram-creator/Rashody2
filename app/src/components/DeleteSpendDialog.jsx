import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

// Кнопка «Удалить» и окно с вопросом перед удалением траты
function DeleteSpendDialog(props) {
  const [isOpen, setIsOpen] = useState(false)
  const [error, setError] = useState('')

  // Открывает или закрывает окно и убирает старую ошибку
  function handleOpenChange(nextIsOpen) {
    setIsOpen(nextIsOpen)
    setError('')
  }

  // Просит App удалить трату; если не получилось, показывает ошибку
  function handleDelete() {
    if (!props.onDelete()) {
      setError('Трата не удалена. Разрешите браузеру хранить данные и попробуйте снова.')
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" aria-label={`Удалить трату ${props.amount}, ${props.category}, ${props.date}`}>
          Удалить
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="pr-10">Удалить трату?</DialogTitle>
          <DialogDescription>
            {props.amount} в категории «{props.category}». Вернуть её будет нельзя.
          </DialogDescription>
        </DialogHeader>
        {error !== '' && <p className="text-sm text-destructive" role="alert">{error}</p>}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Отмена</Button>
          </DialogClose>
          <Button variant="destructive" onClick={handleDelete}>Удалить</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default DeleteSpendDialog
