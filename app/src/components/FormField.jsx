import { Label } from '@/components/ui/label'

// Поле формы: подпись, само поле (children) и текст ошибки под ним
function FormField(props) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={props.id}>{props.label}</Label>
      {props.children}
      {props.error !== '' && (
        <p id={`${props.id}-error`} className="text-sm text-destructive">{props.error}</p>
      )}
    </div>
  )
}

export default FormField
