"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Calendar,
  FileText,
  Loader2,
  AlertCircle,
  Hash,
  RefreshCw,
  Trash,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { usePosts } from "@/contexts/posts-context";
import { useAuth } from "@/contexts/auth-context";
import { useSelectedPost } from "@/contexts/selected-post-context";
import { ImageSearchModal } from "./image-search-modal";
import {
  parseVocabularyContent,
  VocabularyEntry,
  deletePost,
  updatePost,
} from "@/lib/graphql/client";
import { VocabularyEntryComponent } from "./vocabulary-entry";

interface PostVocabularyState {
  [postId: string]: VocabularyEntry[];
}

export function BooksLibraryCard() {
  const { posts, loading, error, refreshPosts } = usePosts();
  const { session } = useAuth();
  const { selectedPost, setSelectedPost } = useSelectedPost();

  const [isOpen, setIsOpen] = useState(true);
  const [imageModalVisible, setImageModalVisible] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<{
    word: string;
    entry: VocabularyEntry;
    postId: string;
  } | null>(null);

  const [vocabularyMap, setVocabularyMap] = useState<PostVocabularyState>({});

  useEffect(() => {
    if (!loading && posts.length > 0) {
      const updatedMap: PostVocabularyState = {};
      posts.forEach((post) => {
        updatedMap[post.id] = parseVocabularyContent(post.content);
      });
      setVocabularyMap(updatedMap);
    }
  }, [loading, posts]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleImageSelection = async (url: string) => {
    if (!selectedEntry || !session?.access_token) return;

    const { postId, entry } = selectedEntry;
    const updated = [...(vocabularyMap[postId] || [])];
    const index = updated.findIndex((e) => e.word === entry.word);

    if (index !== -1) {
      updated[index] = { ...updated[index], image_url: url };
      setVocabularyMap((prev) => ({ ...prev, [postId]: updated }));
      toast.success(`Image updated for "${entry.word}"`);

      try {
        await updatePost(
          postId,
          { content: JSON.stringify(updated) },
          session.access_token
        );
      } catch {
        toast.error("Failed to persist image update.");
      }
    }

    setImageModalVisible(false);
  };

  const openImageModal = (entry: VocabularyEntry, postId: string) => {
    setSelectedEntry({ word: entry.word, entry, postId });
    setImageModalVisible(true);
  };

  const handleDeletePost = async (postId: string) => {
    const token = session?.access_token;
    if (!token) return;

    try {
      await deletePost(postId, token);
      refreshPosts();
      toast.success("Post deleted successfully!");
      if (selectedPost?.id === postId) {
        setSelectedPost(null);
      }
    } catch {
      toast.error("Failed to delete post");
    }
  };

  const handlePostClick = (post: any) => {
    // setSelectedPost((prev) => (prev?.id === post.id ? null : post));
    setSelectedPost(post);
  };

  return (
    <>
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader
          className="cursor-pointer"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <div className="flex items-center justify-between">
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
                  Browse and study your vocabulary books
                  {posts.length > 0 &&
                    ` (${posts.length} book${posts.length === 1 ? "" : "s"})`}
                  {selectedPost && (
                    <span className="block text-green-600 font-medium mt-1">
                      ✓ Selected: {selectedPost.title}
                    </span>
                  )}
                </CardDescription>
              </div>
            </div>
            <div>
              {isOpen ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </div>
          </div>
        </CardHeader>

        {isOpen && (
          <CardContent className="space-y-6">
            {loading ? (
              <div className="flex items-center justify-center py-8 space-x-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span className="text-muted-foreground">
                  Loading your books...
                </span>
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
                <p className="text-sm">
                  Upload your first vocabulary book to get started!
                </p>
              </div>
            ) : (
              posts.map((post) => {
                const vocabulary = vocabularyMap[post.id] || [];
                return (
                  <div
                    key={post.id}
                    className={`relative space-y-4 border rounded-lg p-4 cursor-pointer transition-all duration-200 hover:bg-green-200 ${
                      selectedPost?.id === post.id
                        ? "border-green-500 bg-green-200 shadow-lg"
                        : "border-muted hover:border-green-300"
                    }`}
                    onClick={() => handlePostClick(post)}
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeletePost(post.id);
                      }}
                    >
                      <Trash className="h-4 w-4 text-destructive hover:text-destructive/80" />
                    </Button>

                    <div className="space-y-1">
                      <div className="text-lg font-semibold text-foreground">
                        {post.title}
                      </div>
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

                    {vocabulary.length > 0 ? (
                      <div className="space-y-2">
                        {vocabulary.map((entry, index) => (
                          <VocabularyEntryComponent
                            key={index}
                            entry={entry}
                            index={index}
                            onImageClick={() => openImageModal(entry, post.id)}
                          />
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
        )}
      </Card>

      <ImageSearchModal
        visible={imageModalVisible}
        onClose={() => setImageModalVisible(false)}
        query={selectedEntry?.word || ""}
        onSelectImage={handleImageSelection}
      />
    </>
  );
}
