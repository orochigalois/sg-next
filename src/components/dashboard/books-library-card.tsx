'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { BookOpen, FileText } from 'lucide-react';

export function BooksLibraryCard() {
  return (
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
  );
}