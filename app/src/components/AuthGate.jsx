import { useEffect, useState } from 'react'
import App from '../App.jsx'
import AuthForm from './AuthForm.jsx'
import { supabase } from '../supabase.js'

// Показывает страницу расходов вошедшему человеку, остальным — форму входа
function AuthGate() {
  const [user, setUser] = useState(null)
  const [isChecking, setIsChecking] = useState(supabase !== null)

  // Следит за входом и выходом, пока страница открыта
  useEffect(() => {
    if (supabase === null) {
      return undefined
    }

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setIsChecking(false)
    })

    return () => data.subscription.unsubscribe()
  }, [])

  if (user !== null) {
    return <App key={user.id} email={user.email ?? ''} />
  }

  return (
    <main className="mx-auto w-[min(100%-32px,400px)] pt-8 pb-12">
      <header className="mb-8">
        <p className="text-sm font-bold text-muted-foreground">Личный бюджет</p>
        <h1 className="mt-1 text-3xl font-extrabold">Мои расходы</h1>
      </header>
      {supabase === null && (
        <p className="text-destructive" role="alert">
          Страница не настроена: добавьте адрес и публичный ключ Supabase в файл app/.env.local.
        </p>
      )}
      {isChecking && <p className="text-muted-foreground">Проверяем вход…</p>}
      {supabase !== null && !isChecking && <AuthForm />}
    </main>
  )
}

export default AuthGate
