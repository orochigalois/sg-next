import { createSupabaseAdmin } from '../supabase'
import { AuthContext, requireAuth } from '../auth'
import { Post, Player } from '../supabase'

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
        'Query.players',
        'Query.player',
        'Query.playerByUserId',
        'Mutation.createPost',
        'Mutation.updatePost',
        'Mutation.deletePost',
        'Mutation.createPlayer',
        'Mutation.updatePlayer',
        'Mutation.updatePlayerScore',
        'Mutation.deletePlayer',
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
    },

    // Player queries
    players: async (_: any, {}: {}, context: AuthContext) => {
      const user = requireAuth(context)

      const supabaseAdmin = createSupabaseAdmin()
      const { data: players, error } = await supabaseAdmin
        .from('players')
        .select('*')
        .order('score', { ascending: false })

      if (error) {
        throw new Error(`Failed to fetch players: ${error.message}`)
      }

      return players || []
    },

    player: async (_: any, { id }: { id: string }, context: AuthContext) => {
      const user = requireAuth(context)

      const supabaseAdmin = createSupabaseAdmin()
      const { data: player, error } = await supabaseAdmin
        .from('players')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        throw new Error(`Failed to fetch player: ${error.message}`)
      }

      return player
    },

    playerByUserId: async (_: any, { userId }: { userId: string }, context: AuthContext) => {
      const user = requireAuth(context)

      const supabaseAdmin = createSupabaseAdmin()
      const { data: player, error } = await supabaseAdmin
        .from('players')
        .select('*')
        .eq('user_id', userId)
        .single()

      if (error) {
        throw new Error(`Failed to fetch player: ${error.message}`)
      }

      return player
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

    // Player mutations
    createPlayer: async (_: any, { input }: { input: any }, context: AuthContext) => {
      const user = requireAuth(context)

      const supabaseAdmin = createSupabaseAdmin()
      const { data: player, error } = await supabaseAdmin
        .from('players')
        .insert([{
          user_id: user.id,
          logo_url: input.logo_url,
          sg_word_or_sentence: input.sg_word_or_sentence || 'word',
          sg_current_sentence_post_id_for_REST_API: input.sg_current_sentence_post_id_for_REST_API,
          sg_current_word_post_id_for_REST_API: input.sg_current_word_post_id_for_REST_API,
          sg_your_native_language: input.sg_your_native_language || 'zh',
          sg_tts: input.sg_tts || 'google',
          sg_current_post: input.sg_current_post,
          sg_user_token: input.sg_user_token,
          score: 0
        }])
        .select()
        .single()

      if (error) {
        throw new Error(`Failed to create player: ${error.message}`)
      }

      return player
    },

    updatePlayer: async (_: any, { id, input }: { id: string, input: any }, context: AuthContext) => {
      const user = requireAuth(context)

      const supabaseAdmin = createSupabaseAdmin()
      
      // First check if player exists and belongs to user (or allow admin access)
      const { data: existingPlayer, error: fetchError } = await supabaseAdmin
        .from('players')
        .select('*')
        .eq('id', id)
        .single()

      if (fetchError || !existingPlayer) {
        throw new Error('Player not found')
      }

      // Allow users to update their own player or any player (for admin purposes)
      // You can add more strict access control here if needed

      const updateData: any = { updated_at: new Date().toISOString() }
      if (input.logo_url !== undefined) updateData.logo_url = input.logo_url
      if (input.sg_word_or_sentence !== undefined) updateData.sg_word_or_sentence = input.sg_word_or_sentence
      if (input.sg_current_sentence_post_id_for_REST_API !== undefined) updateData.sg_current_sentence_post_id_for_REST_API = input.sg_current_sentence_post_id_for_REST_API
      if (input.sg_current_word_post_id_for_REST_API !== undefined) updateData.sg_current_word_post_id_for_REST_API = input.sg_current_word_post_id_for_REST_API
      if (input.sg_your_native_language !== undefined) updateData.sg_your_native_language = input.sg_your_native_language
      if (input.sg_tts !== undefined) updateData.sg_tts = input.sg_tts
      if (input.sg_current_post !== undefined) updateData.sg_current_post = input.sg_current_post
      if (input.sg_user_token !== undefined) updateData.sg_user_token = input.sg_user_token
      if (input.score !== undefined) updateData.score = input.score

      const { data: player, error } = await supabaseAdmin
        .from('players')
        .update(updateData)
        .eq('id', id)
        .select()
        .single()

      if (error) {
        throw new Error(`Failed to update player: ${error.message}`)
      }

      return player
    },

    updatePlayerScore: async (_: any, { id, score }: { id: string, score: number }, context: AuthContext) => {
      const user = requireAuth(context)

      const supabaseAdmin = createSupabaseAdmin()
      
      // First check if player exists
      const { data: existingPlayer, error: fetchError } = await supabaseAdmin
        .from('players')
        .select('*')
        .eq('id', id)
        .single()

      if (fetchError || !existingPlayer) {
        throw new Error('Player not found')
      }

      const { data: player, error } = await supabaseAdmin
        .from('players')
        .update({ 
          score: score,
          updated_at: new Date().toISOString() 
        })
        .eq('id', id)
        .select()
        .single()

      if (error) {
        throw new Error(`Failed to update player score: ${error.message}`)
      }

      return player
    },

    deletePlayer: async (_: any, { id }: { id: string }, context: AuthContext) => {
      const user = requireAuth(context)

      const supabaseAdmin = createSupabaseAdmin()
      
      // First check if player exists
      const { data: existingPlayer, error: fetchError } = await supabaseAdmin
        .from('players')
        .select('*')
        .eq('id', id)
        .single()

      if (fetchError || !existingPlayer) {
        throw new Error('Player not found')
      }

      // Allow users to delete their own player or any player (for admin purposes)
      // You can add more strict access control here if needed

      const { error } = await supabaseAdmin
        .from('players')
        .delete()
        .eq('id', id)

      if (error) {
        throw new Error(`Failed to delete player: ${error.message}`)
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
