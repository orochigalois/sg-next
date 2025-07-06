import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Check if environment variables are properly set
if (!supabaseUrl || supabaseUrl === 'your_supabase_url') {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL environment variable')
}

if (!supabaseAnonKey || supabaseAnonKey === 'your_supabase_anon_key') {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable')
}

// Client for frontend use
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Admin client for backend operations (server-side only)
export const createSupabaseAdmin = () => {
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
  
  if (!supabaseServiceRoleKey || supabaseServiceRoleKey === 'your_supabase_service_role_key') {
    throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY environment variable')
  }
  
  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  })
}

// Database types
export interface Post {
  id: string
  title: string
  content: string
  user_id: string
  created_at: string
  updated_at: string
}

export interface User {
  id: string
  email: string
  created_at: string
}

export interface Player {
  id: string
  user_id: string
  logo_url?: string
  sg_word_or_sentence: string
  sg_current_sentence_post_id_for_REST_API?: string
  sg_current_word_post_id_for_REST_API?: string
  sg_your_native_language: string
  sg_tts: string
  sg_current_post?: string
  sg_user_token?: string
  score: number
  created_at: string
  updated_at: string
}
