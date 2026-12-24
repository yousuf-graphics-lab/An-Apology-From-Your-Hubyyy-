import { createClient } from '@supabase/supabase-js'

// This is a publishable key, not a secret. Row-level security protects all writes and drafts.
const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || 'https://sbunyxmlttpxjoxctnxc.supabase.co'
const key = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || 'sb_publishable_ve9NVcTBmb3eo1B-OIHicg_kAdQfzCD'
export const supabase = url && key ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null
export const bucket = 'samiya-little-world'
export const draftBucket = 'samiya-little-world-drafts'
export const isBackendConfigured = Boolean(supabase)
