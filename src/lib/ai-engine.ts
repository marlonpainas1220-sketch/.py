import OpenAI from 'openai';
import { ContentRequest, ContentOutput, ProfileType } from '@/types';
import { getSystemPrompt } from '@/config/profiles';
import { buildContentPrompt } from '@/config/prompts';
import { validateContent, parseContentOutput } from './validation';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const MODEL = process.env.OPENAI_MODEL || 'gpt-4-turbo-preview';
const MAX_RETRIES = 2;

export class AIContentEngine {
  async generateContent(request: ContentRequest): Promise<ContentOutput> {
    const systemPrompt = getSystemPrompt(
      request.profileId,
      request.personalityMode,
      request.boldnessLevel
    );

    const contentPrompt = buildContentPrompt(
      request.mode,
      request.topic,
      request.customPrompt
    );

    let attempt = 0;
    let lastError: string[] = [];

    while (attempt < MAX_RETRIES) {
      try {
        const response = await openai.chat.completions.create({
          model: MODEL,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: contentPrompt },
            ...(attempt > 0 && lastError.length > 0
              ? [{
                  role: 'user' as const,
                  content: `Previous attempt had issues: ${lastError.join(', ')}. Please fix and regenerate.`
                }]
              : [])
          ],
          temperature: 0.8,
          max_tokens: 2000
        });

        const rawContent = response.choices[0].message.content || '';
        const parsedContent = parseContentOutput(rawContent);

        const output: ContentOutput = {
          title: parsedContent.title,
          text: parsedContent.text || '',
          story: parsedContent.story,
          script: parsedContent.script,
          caption: parsedContent.caption,
          cta: parsedContent.cta,
          notes: parsedContent.notes,
          metadata: {
            profileId: request.profileId,
            mode: request.mode,
            generatedAt: new Date().toISOString(),
            validated: false
          }
        };

        const validation = validateContent(output, request.profileId);

        output.metadata.validated = validation.isValid;
        output.metadata.validationErrors = validation.errors;

        if (validation.isValid) {
          return output;
        }

        lastError = validation.errors;
        attempt++;

        if (attempt >= MAX_RETRIES) {
          return output;
        }
      } catch (error) {
        throw new Error(`AI generation failed: ${error}`);
      }
    }

    throw new Error('Failed to generate valid content after retries');
  }
}

export const aiEngine = new AIContentEngine();
