import { useEffect, useState } from 'react'
import App from '../App.jsx'
import AuthForm from './AuthForm.jsx'
import LoadError from './LoadError.jsx'
import { isSessionUnreachable } from '../auth.js'
import { supabase } from '../supabase.js'

const CHECK_LIMIT_MS = 8000

// Перезагружает страницу: иначе Supabase минуту помнит прошлую неудачу
function reloadPage() {
  window.location.reload()
}

// Показывает страницу расходов вошедшему человеку, остальным — форму входа
function AuthGate() {
  const [user, setUser] = useState(null)
  const [isChecking, setIsChecking] = useState(supabase !== null)
  const [isUnreachable, setIsUnreachable] = useState(false)

  // Узнаёт, нужна форма входа или вход сохранён, но нет связи
  async function checkSession() {
    setIsUnreachable(await isSessionUnreachable())
    setIsChecking(false)
  }

  // Следит за входом и выходом, пока страница открыта
  useEffect(() => {
    if (supabase === null) {
      return undefined
    }

    // Без связи проверка длится около 30 секунд, поэтому сообщаем раньше
    const timer = setTimeout(() => {
      setIsUnreachable(true)
      setIsChecking(false)
    }, CHECK_LIMIT_MS)

    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      clearTimeout(timer)
      setUser(session?.user ?? null)

      if (event === 'INITIAL_SESSION' && session === null) {
        // Внутри этого события Supabase вызывать нельзя, поэтому — сразу после него
        setTimeout(checkSession, 0)
      } else {
        setIsUnreachable(false)
        setIsChecking(false)
      }
    })

    return () => {
      clearTimeout(timer)
      data.subscription.unsubscribe()
    }
  }, [])

  if (user !== null) {
    return <App key={user.id} userId={user.id} email={user.email ?? ''} />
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
      {!isChecking && isUnreachable && <LoadError onRetry={reloadPage} />}
      {supabase !== null && !isChecking && !isUnreachable && <AuthForm />}
    </main>
  )
}

export default AuthGate
