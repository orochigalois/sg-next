'use client';

import { Card, CardContent } from '@/components/ui/card';
import { VocabularyEntry } from '@/lib/graphql/client';

interface VocabularyEntryProps {
  entry: VocabularyEntry;
  index: number;
}

export function VocabularyEntryComponent({ entry, index }: VocabularyEntryProps) {
  return (
    <Card className="mb-3">
      <CardContent className="p-4 space-y-3">
        {/* Entry number and dummy image */}
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-semibold text-sm">#{index + 1}</span>
            </div>
          </div>
          
          {/* Word section */}
          <div className="flex-1 space-y-2">
            <div className="space-y-1">
              <h4 className="font-semibold text-foreground text-lg">
                {entry.word}
              </h4>
              <p className="text-muted-foreground text-sm">
                {entry.word_in_native_language}
              </p>
            </div>
            
            {/* Sentence section */}
            <div className="space-y-1">
              <p className="text-foreground text-sm leading-relaxed">
                "{entry.sentence}"
              </p>
              <p className="text-muted-foreground text-xs leading-relaxed">
                "{entry.sentence_in_native_language}"
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
