import { createClient } from '@supabase/supabase-js'

// Same project your original pages use. The anon/publishable key is meant to be public.
// To override, set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Vercel -> Settings -> Environment Variables.
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://mxdafiiwxqiydbavfvjy.supabase.co'
const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_hO0bVZBY_3OXtAMxdpo2aQ_S4B3WKIc'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
