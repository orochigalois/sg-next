'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';

interface RouteGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  redirectTo?: string;
}

export function RouteGuard({ 
  children, 
  requireAuth = true, 
  redirectTo = '/login' 
}: RouteGuardProps) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    // Check if we're still loading
    if (loading) {
      return;
    }

    // Check auth requirement
    if (requireAuth && !user) {
      router.push(redirectTo);
      return;
    }

    // If user is logged in and trying to access auth pages, redirect to dashboard
    if (!requireAuth && user) {
      router.push('/dashboard');
      return;
    }

    setAuthorized(true);
  }, [user, loading, requireAuth, redirectTo, router]);

  // Show loading state while auth is being checked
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

  // Don't render anything if not authorized yet
  if (!authorized) {
    return null;
  }

  return <>{children}</>;
}
