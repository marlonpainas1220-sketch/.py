import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { aiEngine } from '@/lib/ai-engine';
import { ContentRequest } from '@/types';

const GenerateRequestSchema = z.object({
  profileId: z.enum(['AI_INFLUENCER', 'GOSSIP_PAGE']),
  mode: z.enum(['post', 'story', 'script', 'full_package']),
  topic: z.string().optional(),
  customPrompt: z.string().optional(),
  personalityMode: z.enum(['A', 'B']).optional(),
  boldnessLevel: z.number().min(1).max(10).optional()
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = GenerateRequestSchema.parse(body);

    const contentRequest: ContentRequest = {
      profileId: validated.profileId,
      mode: validated.mode,
      topic: validated.topic,
      customPrompt: validated.customPrompt,
      personalityMode: validated.personalityMode,
      boldnessLevel: validated.boldnessLevel
    };

    const content = await aiEngine.generateContent(contentRequest);

    return NextResponse.json({
      success: true,
      data: content
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid request data',
          details: error.errors
        },
        { status: 400 }
      );
    }

    console.error('Content generation error:', error);

    return NextResponse.json(
      {
        success: false,
        error: 'Content generation failed',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
