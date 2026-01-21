'use client';

import { useState } from 'react';
import { ContentForm } from '@/components/ContentForm';
import { ContentDisplay } from '@/components/ContentDisplay';
import { ContentOutput } from '@/types';

export default function Home() {
  const [generatedContent, setGeneratedContent] = useState<ContentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async (content: ContentOutput) => {
    setGeneratedContent(content);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Content Command Tower
          </h1>
          <p className="text-gray-600">
            AI-powered content generation for your automated workflows
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <ContentForm onGenerate={handleGenerate} setIsLoading={setIsLoading} />
          </div>

          <div>
            <ContentDisplay content={generatedContent} isLoading={isLoading} />
          </div>
        </div>
      </div>
    </main>
  );
}
