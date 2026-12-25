import { supabase } from './supabase.js'

export const MIN_PASSWORD_LENGTH = 8

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const NETWORK_ERROR = 'Нет связи с сервером. Проверьте интернет и попробуйте снова.'
const UNKNOWN_ERROR = 'Не получилось. Попробуйте ещё раз чуть позже.'

// Русские тексты для кодов ошибок Supabase
const ERROR_TEXTS = {
  invalid_credentials: 'Неверная почта или пароль.',
  email_not_confirmed: 'Подтвердите почту: откройте ссылку в письме.',
  email_address_invalid: 'Эта почта не подходит. Проверьте, нет ли опечатки.',
  email_address_not_authorized: 'На эту почту письмо отправить нельзя. Укажите почту, с которой вы вошли в Supabase.',
  over_email_send_rate_limit: 'Слишком много писем подряд. Попробуйте через час.',
  over_request_rate_limit: 'Слишком много попыток. Подождите несколько минут.',
  weak_password: 'Пароль слишком простой. Придумайте другой.',
  signup_disabled: 'Создание новых аккаунтов выключено.',
}

// Переводит ошибку Supabase в понятный русский текст
function getErrorText(error) {
  if (error.name === 'AuthRetryableFetchError') {
    return NETWORK_ERROR
  }

  return ERROR_TEXTS[error.code] ?? UNKNOWN_ERROR
}

// Возвращает тексты ошибок для почты и пароля; пустая строка — ошибки нет
export function getAuthErrors(email, password, isNewAccount) {
  const errors = { email: '', password: '' }

  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Введите почту, например name@example.com.'
  }

  if (isNewAccount && password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Пароль — не короче ${MIN_PASSWORD_LENGTH} символов.`
  } else if (password === '') {
    errors.password = 'Введите пароль.'
  }

  return errors
}

// Проверяет сохранённый вход; true — он есть, но обновить его мешает связь
export async function isSessionUnreachable() {
  const { error } = await supabase.auth.getSession()

  return error?.name === 'AuthRetryableFetchError'
}

// Входит по почте и паролю; возвращает текст ошибки или пустую строку
export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })

  return error ? getErrorText(error) : ''
}

// Создаёт аккаунт; занятая почта — не ошибка, чтобы не выдать чужой аккаунт
export async function signUp(email, password) {
  const { error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: { emailRedirectTo: window.location.origin + window.location.pathname },
  })
  const isTaken = error?.code === 'user_already_exists' || error?.code === 'email_exists'

  return error && !isTaken ? getErrorText(error) : ''
}

// Выходит из аккаунта в этом браузере; возвращает текст ошибки или пустую строку
export async function signOut() {
  const { error } = await supabase.auth.signOut({ scope: 'local' })

  return error ? getErrorText(error) : ''
}
