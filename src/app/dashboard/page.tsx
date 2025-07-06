"use client";

import { useAuth } from "@/contexts/auth-context";
import { PostsProvider } from "@/contexts/posts-context";
import { SelectedPostProvider } from "@/contexts/selected-post-context";
import { RouteGuard } from "@/components/auth/route-guard";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { LogOut } from "lucide-react";
import { BookUploadCard } from "@/components/dashboard/book-upload-card";
import { BooksLibraryCard } from "@/components/dashboard/books-library-card";
import { LeaderboardCard } from "@/components/dashboard/leaderboard-card";
import { VocabularyGamesCard } from "@/components/dashboard/vocabulary-games-card";

export default function DashboardPage() {
  const { user, signOut } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success("Logged out successfully");
    } catch {
      toast.error("Failed to logout");
    }
  };

  return (
    <RouteGuard>
      <PostsProvider>
        <SelectedPostProvider>
          <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0">
                  <h1 className="text-2xl font-bold text-gray-900">
                    SG-Next Dashboard
                  </h1>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0 text-sm text-gray-600">
                    <span className="text-center sm:text-left break-words">
                      Welcome, {user?.email}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleLogout}
                      className="flex items-center justify-center"
                    >
                      <LogOut className="h-4 w-4 mr-1" />
                      <span>Logout</span>
                    </Button>
                  </div>
                </div>
              </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="grid grid-cols-1 gap-6">
                <LeaderboardCard />
                <BookUploadCard />
                <BooksLibraryCard />
                <VocabularyGamesCard />
              </div>
            </main>
          </div>
        </SelectedPostProvider>
      </PostsProvider>
    </RouteGuard>
  );
}
