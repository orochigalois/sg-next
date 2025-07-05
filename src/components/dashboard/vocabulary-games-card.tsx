'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Gamepad2, PlayCircle } from 'lucide-react';

export function VocabularyGamesCard() {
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
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {/* Custom fancy icon button */}
          <div className="relative group cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-200"></div>
            <div className="relative bg-white p-6 rounded-xl border-2 border-gray-200 group-hover:border-purple-300 transition-all duration-200">
              <div className="flex items-center justify-center space-x-3">
                <PlayCircle className="h-8 w-8 text-purple-600" />
                <div className="text-center">
                  <div className="text-lg font-semibold text-gray-900">Start Playing</div>
                  <div className="text-sm text-gray-600">Challenge yourself now!</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" className="text-xs">
              Quick Match
            </Button>
            <Button variant="outline" size="sm" className="text-xs">
              Practice Mode
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}