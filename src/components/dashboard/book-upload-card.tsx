'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Upload } from 'lucide-react';

export function BookUploadCard() {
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
    } catch {
      toast.error('Failed to upload book');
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
          {loading ? 'Uploading...' : 'Upload Book'}
        </Button>
      </CardContent>
    </Card>
  );
}