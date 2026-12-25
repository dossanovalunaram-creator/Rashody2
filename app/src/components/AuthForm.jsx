import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import FormField from './FormField.jsx'
import { getAuthErrors, signIn, signUp } from '../auth.js'

// Форма входа: почта, пароль, кнопки «Войти» и «Создать аккаунт»
function AuthForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({ email: '', password: '' })
  const [formError, setFormError] = useState('')
  const [notice, setNotice] = useState('')
  const [isSending, setIsSending] = useState(false)

  // Проверяет поля и отправляет их; isNewAccount — создать аккаунт, иначе войти
  async function sendForm(form, isNewAccount) {
    const newErrors = getAuthErrors(email, password, isNewAccount)
    const firstInvalidField = Object.keys(newErrors).find((field) => newErrors[field] !== '')
    setErrors(newErrors)
    setFormError('')
    setNotice('')

    if (firstInvalidField) {
      form.elements[firstInvalidField].focus()
    } else {
      setIsSending(true)
      const errorText = isNewAccount ? await signUp(email, password) : await signIn(email, password)
      setIsSending(false)
      setFormError(errorText)

      if (isNewAccount && errorText === '') {
        setNotice('Мы отправили письмо. Откройте ссылку в нём, затем войдите.')
      }
    }
  }

  // Входит по кнопке «Войти» или клавише Enter
  function handleSubmit(event) {
    event.preventDefault()
    sendForm(event.currentTarget, false)
  }

  return (
    <Card>
      <CardContent>
        <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
          <FormField id="auth-email" label="Почта" error={errors.email}>
            <Input
              id="auth-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={errors.email !== ''}
              aria-describedby="auth-email-error"
            />
          </FormField>
          <FormField id="auth-password" label="Пароль" error={errors.password}>
            <Input
              id="auth-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              aria-invalid={errors.password !== ''}
              aria-describedby="auth-password-error"
            />
          </FormField>
          {formError !== '' && <p className="text-sm text-destructive" role="alert">{formError}</p>}
          {notice !== '' && <p className="text-sm font-semibold" role="status">{notice}</p>}
          <Button type="submit" disabled={isSending}>Войти</Button>
          <Button
            type="button"
            variant="outline"
            disabled={isSending}
            onClick={(event) => sendForm(event.currentTarget.form, true)}
          >
            Создать аккаунт
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

export default AuthForm
