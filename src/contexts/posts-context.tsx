'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { fetchUserPosts, Post } from '@/lib/graphql/client';

interface PostsContextType {
  posts: Post[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  refreshPosts: () => Promise<void>;
}

const PostsContext = createContext<PostsContextType | undefined>(undefined);

export function PostsProvider({ children }: { children: React.ReactNode }) {
  const { user, session } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPosts = useCallback(async () => {
    if (!user || !session?.access_token) {
      setLoading(false);
      setPosts([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const userPosts = await fetchUserPosts(user.id, session.access_token);
      setPosts(userPosts);
    } catch (err) {
      console.error('Failed to fetch posts:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  }, [user, session?.access_token]);

  const refreshPosts = useCallback(async () => {
    if (user && session?.access_token) {
      await loadPosts();
    }
  }, [loadPosts, user, session?.access_token]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const value = {
    posts,
    loading,
    error,
    refetch: loadPosts,
    refreshPosts,
  };

  return <PostsContext.Provider value={value}>{children}</PostsContext.Provider>;
}

export function usePosts() {
  const context = useContext(PostsContext);
  if (context === undefined) {
    throw new Error('usePosts must be used within a PostsProvider');
  }
  return context;
}
