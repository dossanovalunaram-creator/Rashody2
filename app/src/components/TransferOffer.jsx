import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

// Предложение перенести траты и лимиты из этого браузера в аккаунт
function TransferOffer(props) {
  const [error, setError] = useState('')
  const [isSending, setIsSending] = useState(false)

  // Просит App перенести данные; если не получилось, показывает ошибку
  async function handleTransfer() {
    setIsSending(true)
    setError('')

    if (!(await props.onTransfer())) {
      setError('Данные не перенесены. Проверьте интернет и попробуйте снова.')
    }

    setIsSending(false)
  }

  return (
    <Card className="mb-8">
      <CardContent className="grid gap-3">
        <p className="font-semibold">В этом браузере есть сохранённые данные. Трат: {props.spendCount}.</p>
        {error !== '' && <p className="text-destructive" role="alert">{error}</p>}
        <div className="flex flex-wrap gap-3">
          <Button disabled={isSending} onClick={handleTransfer}>
            {isSending ? 'Переносим…' : 'Перенести в мой аккаунт'}
          </Button>
          <Button variant="outline" disabled={isSending} onClick={props.onDecline}>Не переносить</Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default TransferOffer
