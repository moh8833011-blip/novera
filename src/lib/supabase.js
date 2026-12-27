import { createClient } from '@supabase/supabase-js'
import { SUPABASE } from './config'

// لو المفاتيح مش موجودة، الموقع بيشتغل عادي بالبيانات الثابتة.
export const hasSupabase = Boolean(SUPABASE.url && SUPABASE.key)

export const supabase = hasSupabase
  ? createClient(SUPABASE.url, SUPABASE.key, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  : null
