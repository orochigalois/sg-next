'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Upload } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { usePosts } from '@/contexts/posts-context';

export function BookUploadCard() {
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const { session } = useAuth();
  const { refreshPosts } = usePosts();
  
  const handleFileUpload = async () => {
    if (!uploadFile) {
      toast.error('Please select a file to upload');
      return;
    }

    const allowedTypes = ['text/csv', 'text/plain'];
    if (!allowedTypes.includes(uploadFile.type)) {
      toast.error('Invalid file type. Only CSV and TXT are allowed.');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', uploadFile);

      const token = session?.access_token;

      const response = await fetch('/api/translate-and-create-post', {
        method: 'POST',
        body: formData,
        headers: {
          ...(token && { Authorization: `Bearer ${token}` })
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to upload book');
      }

      toast.success('Book uploaded successfully!');
      setUploadFile(null);
      
      // Refresh the posts list to show the new book immediately
      await refreshPosts();
    } catch (error: any) {
      toast.error(error.message || 'Failed to upload book');
    } finally {
      setLoading(false);
    }
  };


  return (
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
          {loading ? 'Uploading & Processing...' : 'Upload Book'}
        </Button>
      </CardContent>
    </Card>
  );
}