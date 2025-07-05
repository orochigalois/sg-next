import jwt from 'jsonwebtoken'
import { createSupabaseAdmin } from './supabase'

export interface AuthContext {
  user?: {
    id: string
    email: string
  }
  isAuthenticated: boolean
}

export async function getAuthContext(request: Request): Promise<AuthContext> {
  try {
    const authHeader = request.headers.get('authorization')
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return { isAuthenticated: false }
    }

    const token = authHeader.substring(7)
    
    // Verify JWT token with Supabase
    const supabaseAdmin = createSupabaseAdmin()
    const { data: { user }, error } = await supabaseAdmin.auth.getUser(token)
    
    if (error || !user) {
      return { isAuthenticated: false }
    }

    return {
      user: {
        id: user.id,
        email: user.email!
      },
      isAuthenticated: true
    }
  } catch (error) {
    console.error('Auth error:', error)
    return { isAuthenticated: false }
  }
}

export function requireAuth(context: AuthContext) {
  if (!context.isAuthenticated || !context.user) {
    throw new Error('Authentication required')
  }
  return context.user
}
