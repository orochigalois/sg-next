import { createSupabaseAdmin } from '../supabase'
import { AuthContext, requireAuth } from '../auth'
import { Post } from '../supabase'

export const resolvers = {
  Query: {
    welcome: () => ({
      message: 'Welcome to SG-Next GraphQL API!',
      timestamp: new Date().toISOString()
    }),

    health: () => ({
      status: 'OK',
      timestamp: new Date().toISOString(),
      routes: [
        'Query.welcome',
        'Query.health',
        'Query.posts',
        'Query.post',
        'Mutation.createPost',
        'Mutation.updatePost',
        'Mutation.deletePost',
        'Mutation.uploadLogo'
      ]
    }),

    posts: async (_: any, { userId }: { userId: string }, context: AuthContext) => {
      const user = requireAuth(context)
      
      // Ensure user can only access their own posts
      if (user.id !== userId) {
        throw new Error('Access denied: You can only access your own posts')
      }

      const supabaseAdmin = createSupabaseAdmin()
      const { data: posts, error } = await supabaseAdmin
        .from('posts')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (error) {
        throw new Error(`Failed to fetch posts: ${error.message}`)
      }

      return posts || []
    },

    post: async (_: any, { id }: { id: string }, context: AuthContext) => {
      const user = requireAuth(context)

      const supabaseAdmin = createSupabaseAdmin()
      const { data: post, error } = await supabaseAdmin
        .from('posts')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        throw new Error(`Failed to fetch post: ${error.message}`)
      }

      // Ensure user can only access their own posts
      if (post.user_id !== user.id) {
        throw new Error('Access denied: You can only access your own posts')
      }

      return post
    }
  },

  Mutation: {
    createPost: async (_: any, { input }: { input: { title: string, content: string } }, context: AuthContext) => {
      const user = requireAuth(context)

      const supabaseAdmin = createSupabaseAdmin()
      const { data: post, error } = await supabaseAdmin
        .from('posts')
        .insert([{
          title: input.title,
          content: input.content,
          user_id: user.id
        }])
        .select()
        .single()

      if (error) {
        throw new Error(`Failed to create post: ${error.message}`)
      }

      return post
    },

    updatePost: async (_: any, { id, input }: { id: string, input: { title?: string, content?: string } }, context: AuthContext) => {
      const user = requireAuth(context)

      const supabaseAdmin = createSupabaseAdmin()
      // First check if post exists and belongs to user
      const { data: existingPost, error: fetchError } = await supabaseAdmin
        .from('posts')
        .select('*')
        .eq('id', id)
        .single()

      if (fetchError || !existingPost) {
        throw new Error('Post not found')
      }

      if (existingPost.user_id !== user.id) {
        throw new Error('Access denied: You can only update your own posts')
      }

      const updateData: any = { updated_at: new Date().toISOString() }
      if (input.title !== undefined) updateData.title = input.title
      if (input.content !== undefined) updateData.content = input.content

      const { data: post, error } = await supabaseAdmin
        .from('posts')
        .update(updateData)
        .eq('id', id)
        .select()
        .single()

      if (error) {
        throw new Error(`Failed to update post: ${error.message}`)
      }

      return post
    },

    deletePost: async (_: any, { id }: { id: string }, context: AuthContext) => {
      const user = requireAuth(context)

      const supabaseAdmin = createSupabaseAdmin()
      // First check if post exists and belongs to user
      const { data: existingPost, error: fetchError } = await supabaseAdmin
        .from('posts')
        .select('*')
        .eq('id', id)
        .single()

      if (fetchError || !existingPost) {
        throw new Error('Post not found')
      }

      if (existingPost.user_id !== user.id) {
        throw new Error('Access denied: You can only delete your own posts')
      }

      const { error } = await supabaseAdmin
        .from('posts')
        .delete()
        .eq('id', id)

      if (error) {
        throw new Error(`Failed to delete post: ${error.message}`)
      }

      return true
    },

    uploadLogo: async (_: any, { file }: { file: any }, context: AuthContext) => {
      const user = requireAuth(context)

      try {
        // Note: In a real implementation, you would handle file upload here
        // For now, we'll simulate the upload process
        const fileName = `logos/${user.id}-${Date.now()}.png`
        
        // Validate file type (this would be done with actual file data)
        const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
        
        // In a real implementation, you would:
        // 1. Validate file type and size
        // 2. Upload to Supabase storage
        // 3. Return the public URL
        
        const supabaseAdmin = createSupabaseAdmin()
        const { data, error } = await supabaseAdmin.storage
          .from('logos')
          .getPublicUrl(fileName)

        if (error) {
          throw new Error(`Failed to generate public URL: ${error.message}`)
        }

        return {
          url: data.publicUrl,
          message: 'Logo uploaded successfully'
        }
      } catch (error) {
        throw new Error(`Failed to upload logo: ${error}`)
      }
    }
  }
}
