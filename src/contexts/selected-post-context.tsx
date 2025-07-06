'use client';

import { createContext, useContext, useState } from 'react';
import { Post } from '@/lib/graphql/client';

interface SelectedPostContextType {
  selectedPost: Post | null;
  setSelectedPost: (post: Post | null) => void;
}

const SelectedPostContext = createContext<SelectedPostContextType | undefined>(undefined);

export function SelectedPostProvider({ children }: { children: React.ReactNode }) {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const value = {
    selectedPost,
    setSelectedPost,
  };

  return (
    <SelectedPostContext.Provider value={value}>
      {children}
    </SelectedPostContext.Provider>
  );
}

export function useSelectedPost() {
  const context = useContext(SelectedPostContext);
  if (context === undefined) {
    throw new Error('useSelectedPost must be used within a SelectedPostProvider');
  }
  return context;
}
