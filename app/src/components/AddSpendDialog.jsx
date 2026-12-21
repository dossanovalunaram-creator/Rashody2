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

  // Передаёт трату в App и закрывает окно
  function handleAdd(spend) {
    props.onAdd(spend)
    setIsOpen(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="w-full sm:w-auto">Добавить трату</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Новая трата</DialogTitle>
          <DialogDescription>Заполните сумму, категорию и дату.</DialogDescription>
        </DialogHeader>
        <SpendForm onAdd={handleAdd} />
      </DialogContent>
    </Dialog>
  )
}

export default AddSpendDialog
