'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { RouteGuard } from '@/components/auth/route-guard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { 
  Upload, 
  BookOpen, 
  Trophy, 
  Gamepad2, 
  LogOut,
  FileText,
  Star,
  PlayCircle 
} from 'lucide-react';

export default function DashboardPage() {
  const { user, signOut } = useAuth();
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileUpload = async () => {
    if (!uploadFile) {
      toast.error('Please select a file to upload');
      return;
    }

    setLoading(true);
    try {
      // TODO: Implement file upload to backend
      toast.success('Book uploaded successfully!');
      setUploadFile(null);
    } catch (error) {
      toast.error('Failed to upload book');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success('Logged out successfully');
    } catch (error) {
      toast.error('Failed to logout');
    }
  };

  return (
    <RouteGuard>
      <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-900">
              SG-Next Dashboard
            </h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {user?.email}
              </span>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleLogout}
                className="flex items-center space-x-2"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* 1. Book Upload Card */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Upload className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-xl">Book Upload</CardTitle>
                  <CardDescription>
                    Upload your vocabulary book CSV files
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="book-file">Select CSV File</Label>
                <Input
                  id="book-file"
                  type="file"
                  accept=".csv"
                  onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                  className="cursor-pointer"
                />
              </div>
              <Button 
                onClick={handleFileUpload}
                disabled={!uploadFile || loading}
                className="w-full"
              >
                {loading ? 'Uploading...' : 'Upload Book'}
              </Button>
            </CardContent>
          </Card>

          {/* 2. Books Index Card */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <BookOpen className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <CardTitle className="text-xl">Books Library</CardTitle>
                  <CardDescription>
                    Browse and study your vocabulary books
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="space-y-4 cursor-pointer">
                    <div className="bg-gray-50 p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-gray-400 transition-colors">
                      <div className="flex items-center justify-center space-x-2 text-gray-600">
                        <FileText className="h-5 w-5" />
                        <span>View Your Books</span>
                      </div>
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Your Book Library</DialogTitle>
                    <DialogDescription>
                      Click on any book to view its word list
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {/* TODO: Fetch and display actual books */}
                    <div className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <div className="font-medium">Sample Vocabulary Book</div>
                      <div className="text-sm text-gray-600">250 words • Last updated: Today</div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          {/* 3. Ranking Card */}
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

          {/* 4. Games Entry Card */}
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

        </div>
      </main>
      </div>
    </RouteGuard>
  );
}
