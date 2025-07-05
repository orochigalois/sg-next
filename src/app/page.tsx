'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            SG-Next Vocabulary Game
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Master vocabulary through interactive games and book management
          </p>
          
          <div className="max-w-md mx-auto mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Get Started</CardTitle>
                <CardDescription>
                  Join our vocabulary learning community
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Link href="/signup">
                  <Button className="w-full" size="lg">
                    Create Account
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" className="w-full" size="lg">
                    Sign In
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Features</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4">
                <div className="text-3xl mb-2">📚</div>
                <h3 className="font-semibold text-gray-800">Book Management</h3>
                <p className="text-sm text-gray-600">Upload and organize your vocabulary books</p>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl mb-2">🎮</div>
                <h3 className="font-semibold text-gray-800">Interactive Games</h3>
                <p className="text-sm text-gray-600">Learn through engaging vocabulary games</p>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl mb-2">🏆</div>
                <h3 className="font-semibold text-gray-800">Leaderboards</h3>
                <p className="text-sm text-gray-600">Compete with friends and track progress</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
