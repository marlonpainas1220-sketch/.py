'use client';

import { ContentOutput } from '@/types';

interface ContentDisplayProps {
  content: ContentOutput | null;
  isLoading: boolean;
}

export function ContentDisplay({ content, isLoading }: ContentDisplayProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-center h-64 text-gray-500">
          Generate content to see results
        </div>
      </div>
    );
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Generated Content</h2>
        <div className="flex items-center space-x-2">
          {content.metadata.validated ? (
            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
              Validated
            </span>
          ) : (
            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full">
              Needs Review
            </span>
          )}
        </div>
      </div>

      {content.metadata.validationErrors && content.metadata.validationErrors.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded">
          <strong>Validation Issues:</strong>
          <ul className="list-disc list-inside mt-2">
            {content.metadata.validationErrors.map((error, idx) => (
              <li key={idx}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {content.title && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-700">Title</h3>
            <button
              onClick={() => copyToClipboard(content.title || '')}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Copy
            </button>
          </div>
          <div className="bg-gray-50 p-4 rounded border border-gray-200">
            {content.title}
          </div>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-gray-700">Text</h3>
          <button
            onClick={() => copyToClipboard(content.text)}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Copy
          </button>
        </div>
        <div className="bg-gray-50 p-4 rounded border border-gray-200 whitespace-pre-wrap">
          {content.text}
        </div>
      </div>

      {content.story && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-700">Story</h3>
            <button
              onClick={() => copyToClipboard(content.story || '')}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Copy
            </button>
          </div>
          <div className="bg-gray-50 p-4 rounded border border-gray-200 whitespace-pre-wrap">
            {content.story}
          </div>
        </div>
      )}

      {content.script && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-700">Script</h3>
            <button
              onClick={() => copyToClipboard(content.script || '')}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Copy
            </button>
          </div>
          <div className="bg-gray-50 p-4 rounded border border-gray-200 whitespace-pre-wrap">
            {content.script}
          </div>
        </div>
      )}

      {content.caption && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-700">Caption</h3>
            <button
              onClick={() => copyToClipboard(content.caption || '')}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Copy
            </button>
          </div>
          <div className="bg-gray-50 p-4 rounded border border-gray-200 whitespace-pre-wrap">
            {content.caption}
          </div>
        </div>
      )}

      {content.cta && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-700">CTA</h3>
            <button
              onClick={() => copyToClipboard(content.cta || '')}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Copy
            </button>
          </div>
          <div className="bg-gray-50 p-4 rounded border border-gray-200">
            {content.cta}
          </div>
        </div>
      )}

      {content.notes && (
        <div>
          <h3 className="font-semibold text-gray-700 mb-2">Notes</h3>
          <div className="bg-gray-50 p-4 rounded border border-gray-200 whitespace-pre-wrap">
            {content.notes}
          </div>
        </div>
      )}

      <div className="text-xs text-gray-500 pt-4 border-t">
        Generated: {new Date(content.metadata.generatedAt).toLocaleString()}
      </div>
    </div>
  );
}
