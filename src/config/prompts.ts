import { ContentMode } from '@/types';

export const CONTENT_MODE_INSTRUCTIONS: Record<ContentMode, string> = {
  post: `Generate a complete social media POST.

OUTPUT FORMAT:
TITLE: [Attention-grabbing title]
TEXT: [Main post content]
CAPTION: [Instagram/Facebook caption if applicable]
CTA: [Subtle call-to-action]
NOTES: [Any important context]`,

  story: `Generate STORY content (Instagram/Facebook stories).

OUTPUT FORMAT:
TITLE: [Story hook/headline]
TEXT: [Story text content - short and impactful]
NOTES: [Visual suggestions or context]`,

  script: `Generate a SHORT VIDEO SCRIPT (Reels/TikTok).

OUTPUT FORMAT:
TITLE: [Video title/hook]
SCRIPT: [Complete video script with scene directions]
TEXT: [Accompanying caption]
CTA: [Subtle call-to-action]
NOTES: [Production notes]`,

  full_package: `Generate a COMPLETE CONTENT PACKAGE with ALL applicable formats.

OUTPUT FORMAT:
TITLE: [Main title]
TEXT: [Main post content]
STORY: [Story version]
SCRIPT: [Video script]
CAPTION: [Social media caption]
CTA: [Call-to-action]
NOTES: [Production and strategy notes]`
};

export function buildContentPrompt(
  mode: ContentMode,
  topic?: string,
  customPrompt?: string
): string {
  let prompt = CONTENT_MODE_INSTRUCTIONS[mode];

  if (topic) {
    prompt += `\n\nTOPIC: ${topic}`;
  }

  if (customPrompt) {
    prompt += `\n\nADDITIONAL INSTRUCTIONS: ${customPrompt}`;
  }

  prompt += `\n\nREMEMBER:
- Output must be FINAL and READY TO POST
- Strong opening impact required
- Natural human language
- No unnecessary repetition
- Follow ALL profile rules and personality guidelines
- Quality control yourself before responding`;

  return prompt;
}
