import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://YOURPROJECT.supabase.co'
const supabaseAnonKey = 'YOUR_ANON_KEY'

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
)