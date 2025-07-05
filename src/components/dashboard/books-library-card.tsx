'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Calendar, FileText, Loader2, AlertCircle, Hash, RefreshCw } from 'lucide-react';
import { usePosts } from '@/contexts/posts-context';
import { parseVocabularyContent, VocabularyEntry } from '@/lib/graphql/client';
import { VocabularyEntryComponent } from './vocabulary-entry';

export function BooksLibraryCard() {
  const { posts, loading, error } = usePosts();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-green-100 rounded-lg">
            <BookOpen className="h-6 w-6 text-green-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <CardTitle className="text-xl">Books Library</CardTitle>
              {loading && (
                <RefreshCw className="h-4 w-4 text-muted-foreground animate-spin" />
              )}
            </div>
            <CardDescription>
              Browse and study your vocabulary books {posts.length > 0 && `(${posts.length} book${posts.length === 1 ? '' : 's'})`}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {loading ? (
          <div className="flex items-center justify-center py-8 space-x-2">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-muted-foreground">Loading your books...</span>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center py-8 space-x-2 text-destructive">
            <AlertCircle className="h-5 w-5" />
            <span>Failed to load books: {error}</span>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">No books found</p>
            <p className="text-sm">Upload your first vocabulary book to get started!</p>
          </div>
        ) : (
          posts.map((post) => {
            const vocabulary = parseVocabularyContent(post.content);

            return (
              <div key={post.id} className="space-y-4 border border-muted rounded-lg p-4">
                {/* Book Header */}
                <div className="space-y-1">
                  <div className="text-lg font-semibold text-foreground">{post.title}</div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Hash className="w-4 h-4" />
                      {vocabulary.length} entries
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Created {formatDate(post.created_at)}
                    </div>
                  </div>
                </div>

                {/* Vocabulary List */}
                {vocabulary.length > 0 ? (
                  <div className="space-y-2">
                    {vocabulary.map((entry: VocabularyEntry, index: number) => (
                      <VocabularyEntryComponent key={index} entry={entry} index={index} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-muted-foreground border rounded-md bg-muted/50">
                    <FileText className="h-6 w-6 mx-auto mb-2 opacity-50" />
                    <p>No vocabulary entries found in this book.</p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
