"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Trophy, Star, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export function LeaderboardCard() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader
        className="cursor-pointer"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Trophy className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <CardTitle className="text-xl">Leaderboard</CardTitle>
              <CardDescription>
                See how you rank against other players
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
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg border">
              <div className="flex items-center space-x-3">
                <div className="p-1 bg-yellow-500 rounded-full">
                  <Star className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="font-medium">Grace</div>
                  <div className="text-sm text-gray-600">
                    Score: 3220 points
                  </div>
                </div>
              </div>
              <div className="text-2xl font-bold"># 1</div>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg border">
              <div className="flex items-center space-x-3">
                <div className="p-1 bg-yellow-500 rounded-full">
                  <Star className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="font-medium">David</div>
                  <div className="text-sm text-gray-600">
                    Score: 3120 points
                  </div>
                </div>
              </div>
              <div className="text-2xl font-bold"># 2</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border">
              <div className="flex items-center space-x-3">
                <div className="p-1 bg-yellow-500 rounded-full">
                  <Star className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="font-medium">Alex</div>
                  <div className="text-sm text-gray-600">Score: 220 points</div>
                </div>
              </div>
              <div className="text-2xl font-bold text-yellow-600"># 3</div>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
