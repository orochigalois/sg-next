'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Star } from 'lucide-react';

export function LeaderboardCard() {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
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
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border">
            <div className="flex items-center space-x-3">
              <div className="p-1 bg-yellow-500 rounded-full">
                <Star className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="font-medium">Your Rank</div>
                <div className="text-sm text-gray-600">Score: 0 points</div>
              </div>
            </div>
            <div className="text-2xl font-bold text-yellow-600">#--</div>
          </div>
          <Button variant="outline" className="w-full">
            View Full Leaderboard
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}