import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { signOut } from '../auth.js'

// Почта вошедшего человека и кнопка «Выйти»
function AccountBar(props) {
  const [error, setError] = useState('')
  const [isLeaving, setIsLeaving] = useState(false)

  // Выходит из аккаунта; если не получилось — показывает причину
  async function handleSignOut() {
    setIsLeaving(true)
    setError(await signOut())
    setIsLeaving(false)
  }

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between gap-3">
        <p className="min-w-0 text-sm text-muted-foreground [overflow-wrap:anywhere]">{props.email}</p>
        <Button variant="outline" disabled={isLeaving} onClick={handleSignOut}>Выйти</Button>
      </div>
      {error !== '' && <p className="mt-2 text-sm text-destructive" role="alert">{error}</p>}
    </div>
  )
}

export default AccountBar
