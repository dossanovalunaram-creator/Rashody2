import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// Подключение к Supabase; null — в app/.env.local нет адреса или публичного ключа
export const supabase = url && publishableKey ? createClient(url, publishableKey) : null
