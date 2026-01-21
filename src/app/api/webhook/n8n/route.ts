import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { aiEngine } from '@/lib/ai-engine';

const N8NWebhookSchema = z.object({
  action: z.enum(['generate_content']),
  data: z.object({
    profileId: z.enum(['AI_INFLUENCER', 'GOSSIP_PAGE']),
    mode: z.enum(['post', 'story', 'script', 'full_package']),
    topic: z.string().optional(),
    customPrompt: z.string().optional(),
    personalityMode: z.enum(['A', 'B']).optional(),
    boldnessLevel: z.number().min(1).max(10).optional()
  })
});

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    const expectedKey = process.env.N8N_API_KEY;

    if (expectedKey && authHeader !== `Bearer ${expectedKey}`) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validated = N8NWebhookSchema.parse(body);

    if (validated.action === 'generate_content') {
      const content = await aiEngine.generateContent(validated.data);

      return NextResponse.json({
        success: true,
        action: 'generate_content',
        content
      });
    }

    return NextResponse.json(
      { success: false, error: 'Unknown action' },
      { status: 400 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid webhook payload',
          details: error.errors
        },
        { status: 400 }
      );
    }

    console.error('Webhook processing error:', error);

    return NextResponse.json(
      {
        success: false,
        error: 'Webhook processing failed',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
