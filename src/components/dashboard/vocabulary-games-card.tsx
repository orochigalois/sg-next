"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Gamepad2, PlayCircle } from "lucide-react";
import { useSelectedPost } from "@/contexts/selected-post-context";
import { toast } from "sonner";

export function VocabularyGamesCard() {
  const { selectedPost } = useSelectedPost();
  const router = useRouter();

  const handleStartGame = () => {
    if (!selectedPost) {
      toast.error("Please select a book from the Books Library section first!");
      return;
    }
    
    // Store selected post data in localStorage for the game to use
    localStorage.setItem('selectedGameData', JSON.stringify(selectedPost));
    
    // Navigate to game page
    router.push('/game');
    
    toast.success(`Starting game with "${selectedPost.title}"`);
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Gamepad2 className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <CardTitle className="text-xl">Vocabulary Games</CardTitle>
            <CardDescription>
              Practice and improve your vocabulary skills
              {selectedPost && (
                <span className="block text-purple-600 font-medium mt-1">
                  ✓ Ready to play with: {selectedPost.title}
                </span>
              )}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {/* Custom fancy icon button */}
          <div 
            className="relative group cursor-pointer"
            onClick={handleStartGame}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-200"></div>
            <div className="relative bg-white p-6 rounded-xl border-2 border-gray-200 group-hover:border-purple-300 transition-all duration-200">
              <div className="flex items-center justify-center space-x-3">
                <PlayCircle className="h-8 w-8 text-purple-600" />
                <div className="text-center">
                  <div className="text-lg font-semibold text-gray-900">
                    Start Playing
                  </div>
                  <div className="text-sm text-gray-600">
                    Challenge yourself now!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
