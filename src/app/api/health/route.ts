import { NextResponse } from 'next/server'

export async function GET() {
  const routes = [
    'GET / - Welcome message',
    'GET /api/health - Health check endpoint',
    'POST /api/graphql - GraphQL endpoint',
    'POST /api/upload/logo - Upload logo file',
    
    // GraphQL Operations
    'Query.welcome - Welcome message',
    'Query.health - Health check with routes',
    'Query.posts(userId) - Get user posts',
    'Query.post(id) - Get single post',
    'Mutation.createPost - Create new post',
    'Mutation.updatePost - Update existing post',
    'Mutation.deletePost - Delete post',
    'Mutation.uploadLogo - Upload logo via GraphQL'
  ]

  return NextResponse.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    message: 'SG-Next GraphQL API is running',
    routes: routes,
    endpoints: {
      graphql: '/api/graphql',
      upload: '/api/upload/logo',
      health: '/api/health'
    },
    version: '1.0.0',
    stack: {
      framework: 'Next.js',
      api: 'GraphQL (Apollo Server)',
      database: 'Supabase',
      auth: 'Supabase Auth',
      storage: 'Supabase Storage'
    }
  })
}
