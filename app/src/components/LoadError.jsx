import { Button } from '@/components/ui/button'

// Сообщение, что данные не загрузились, и кнопка «Повторить»
function LoadError(props) {
  return (
    <div className="grid justify-items-start gap-3">
      <p className="text-destructive" role="alert">Не удалось загрузить траты. Проверьте интернет.</p>
      <Button variant="outline" onClick={props.onRetry}>Повторить</Button>
    </div>
  )
}

export default LoadError
