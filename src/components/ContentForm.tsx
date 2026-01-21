'use client';

import { useState } from 'react';
import { ContentOutput, ProfileType, ContentMode, PersonalityMode } from '@/types';

interface ContentFormProps {
  onGenerate: (content: ContentOutput) => void;
  setIsLoading: (loading: boolean) => void;
}

export function ContentForm({ onGenerate, setIsLoading }: ContentFormProps) {
  const [profileId, setProfileId] = useState<ProfileType>('AI_INFLUENCER');
  const [mode, setMode] = useState<ContentMode>('post');
  const [topic, setTopic] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [personalityMode, setPersonalityMode] = useState<PersonalityMode>('A');
  const [boldnessLevel, setBoldnessLevel] = useState(5);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profileId,
          mode,
          topic: topic || undefined,
          customPrompt: customPrompt || undefined,
          personalityMode: profileId === 'AI_INFLUENCER' ? personalityMode : undefined,
          boldnessLevel: profileId === 'AI_INFLUENCER' ? boldnessLevel : undefined
        })
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Generation failed');
      }

      onGenerate(data.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-6">Generate Content</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Profile
          </label>
          <select
            value={profileId}
            onChange={(e) => setProfileId(e.target.value as ProfileType)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="AI_INFLUENCER">AI Influencer</option>
            <option value="GOSSIP_PAGE">Gossip Page</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Content Mode
          </label>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as ContentMode)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="post">Post</option>
            <option value="story">Story</option>
            <option value="script">Video Script</option>
            <option value="full_package">Full Package</option>
          </select>
        </div>

        {profileId === 'AI_INFLUENCER' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Personality Mode
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="A"
                    checked={personalityMode === 'A'}
                    onChange={(e) => setPersonalityMode(e.target.value as PersonalityMode)}
                    className="mr-2"
                  />
                  <span>A (Soft Power)</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="B"
                    checked={personalityMode === 'B'}
                    onChange={(e) => setPersonalityMode(e.target.value as PersonalityMode)}
                    className="mr-2"
                  />
                  <span>B (Aggressive Magnetic)</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Boldness Level: {boldnessLevel}
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={boldnessLevel}
                onChange={(e) => setBoldnessLevel(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Subtle</span>
                <span>Balanced</span>
                <span>Bold</span>
              </div>
            </div>
          </>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Topic (Optional)
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter a topic or leave blank"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Custom Instructions (Optional)
          </label>
          <textarea
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="Add any custom instructions"
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Generate Content
        </button>
      </form>
    </div>
  );
}
