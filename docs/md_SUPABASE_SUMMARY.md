# Supabase Configuration Summary - sg-next Shooting Game

## Project Information
- **Project ID**: sdrtsobgmkizpxhkoohq
- **Project Name**: sg-next
- **Region**: ap-southeast-1
- **Status**: ACTIVE_HEALTHY
- **Database Version**: PostgreSQL 17.4.1.048

## Connection Details
- **Project URL**: https://sdrtsobgmkizpxhkoohq.supabase.co
- **Anonymous Key**: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkcnRzb2JnbWtpenB4aGtvb2hxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE2NTczNTksImV4cCI6MjA2NzIzMzM1OX0.yKDA1zwYoXvpuANNSImuc6SDK9YMRHf_l1rCRnKLM8Y

## Database Schema

### 1. Players Table
```sql
CREATE TABLE players (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    logo_url TEXT,
    sg_word_or_sentence TEXT NOT NULL DEFAULT 'word',
    sg_current_sentence_post_id_for_REST_API UUID,
    sg_current_word_post_id_for_REST_API UUID,
    sg_your_native_language TEXT NOT NULL DEFAULT 'zh',
    sg_tts TEXT NOT NULL DEFAULT 'google',
    sg_current_post UUID,
    sg_user_token TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id)
);
```

**Features:**
- Primary key: `id` (UUID)
- Foreign key to `auth.users(id)` for user authentication
- Unique constraint on `user_id` (one player profile per user)
- Automatic timestamps with update trigger
- References to posts table for current game state

### 2. Posts Table
```sql
CREATE TABLE posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT,
    sg_word_or_sentence TEXT NOT NULL DEFAULT 'word',
    sg_done_times INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Features:**
- Primary key: `id` (UUID)
- Foreign key to `auth.users(id)` for user authentication
- Tracks game progress with `sg_done_times`
- Automatic timestamps with update trigger

### 3. Foreign Key Relationships
- `players.user_id` → `auth.users.id`
- `posts.user_id` → `auth.users.id`
- `players.sg_current_sentence_post_id_for_REST_API` → `posts.id`
- `players.sg_current_word_post_id_for_REST_API` → `posts.id`
- `players.sg_current_post` → `posts.id`

## Security Configuration

### Row Level Security (RLS)
Both tables have RLS enabled with comprehensive policies:

#### Players Table Policies:
- Users can only view their own player profile
- Users can only insert their own player profile
- Users can only update their own player profile
- Users can only delete their own player profile

#### Posts Table Policies:
- Users can only view their own posts
- Users can only insert their own posts
- Users can only update their own posts
- Users can only delete their own posts

### Triggers
- `update_updated_at_column()` function for automatic timestamp updates
- Applied to both `players` and `posts` tables

## Storage Configuration

### Player Logos Bucket
- **Bucket Name**: `player-logos`
- **Public Access**: Yes (for logo display)
- **File Size Limit**: 5MB
- **Allowed MIME Types**: image/jpeg, image/png, image/gif, image/webp

### Storage Policies:
- **Upload**: Authenticated users can upload to their own folder (user_id)
- **Read**: Public read access for all logos
- **Update**: Users can update their own logos
- **Delete**: Users can delete their own logos

## Usage Notes

### Authentication
- Uses Supabase Auth with `auth.users` table
- No custom users table needed
- User authentication handled automatically

### File Upload Structure
- Player logos should be uploaded to: `player-logos/{user_id}/{filename}`
- Public URLs available for logo display
- Automatic cleanup when user deletes account (CASCADE)

### Game State Management
- Current game state tracked in `players` table
- Posts represent game content (words/sentences)
- Progress tracking via `sg_done_times` in posts
- Multiple reference fields for different game modes

## Environment Variables
Add these to your `.env.local` file:
```
NEXT_PUBLIC_SUPABASE_URL=https://sdrtsobgmkizpxhkoohq.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkcnRzb2JnbWtpenB4aGtvb2hxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE2NTczNTksImV4cCI6MjA2NzIzMzM1OX0.yKDA1zwYoXvpuANNSImuc6SDK9YMRHf_l1rCRnKLM8Y
```

## Next Steps
1. Install Supabase client in your Next.js app
2. Set up authentication components
3. Create player profile management
4. Implement post creation and management
5. Add file upload functionality for player logos
6. Test RLS policies with different user accounts

## Security Status
✅ All tables have RLS enabled
✅ Proper foreign key constraints
✅ Secure storage policies
✅ Function security path fixed
✅ No security vulnerabilities detected
