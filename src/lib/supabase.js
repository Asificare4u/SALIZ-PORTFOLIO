import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// If the env vars are missing, supabase stays null and the contact form
// falls back to opening the visitor's email app.
export const supabase = url && key ? createClient(url, key) : null
