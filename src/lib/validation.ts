import { ContentOutput, ValidationResult, ProfileType } from '@/types';

const MIN_TEXT_LENGTH = 10;
const MAX_TEXT_LENGTH = 5000;
const MIN_STORY_LENGTH = 5;
const MAX_STORY_LENGTH = 500;

export function validateContent(
  content: ContentOutput,
  profileId: ProfileType
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Basic text validation
  if (!content.text || content.text.trim().length < MIN_TEXT_LENGTH) {
    errors.push('Text content is too short or missing');
  }

  if (content.text && content.text.length > MAX_TEXT_LENGTH) {
    errors.push('Text content exceeds maximum length');
  }

  // Story validation
  if (content.story) {
    if (content.story.length < MIN_STORY_LENGTH) {
      warnings.push('Story content is very short');
    }
    if (content.story.length > MAX_STORY_LENGTH) {
      warnings.push('Story content may be too long for optimal engagement');
    }
  }

  // Profile-specific validation
  if (profileId === 'AI_INFLUENCER') {
    if (!isNaturalHumanLanguage(content.text)) {
      errors.push('Language does not sound natural or human enough');
    }

    if (hasRobotWords(content.text)) {
      errors.push('Content contains robotic or generic phrases');
    }

    if (!hasStrongOpening(content.text)) {
      warnings.push('Opening could be more impactful');
    }

    if (hasExcessiveRepetition(content.text)) {
      errors.push('Content has unnecessary repetition');
    }

    if (content.cta && !isSubtleCTA(content.cta)) {
      warnings.push('CTA could be more subtle');
    }
  }

  if (profileId === 'GOSSIP_PAGE') {
    if (!isViralTone(content.text)) {
      warnings.push('Content tone could be more viral and punchy');
    }

    if (content.text.length > 500) {
      warnings.push('Gossip content should be shorter and more screenshot-friendly');
    }

    if (!hasStrongHook(content.text)) {
      errors.push('Missing strong opening hook');
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
}

function isNaturalHumanLanguage(text: string): boolean {
  const roboticPatterns = [
    /as an ai/i,
    /i'm (just|simply) an? (ai|assistant|bot)/i,
    /i (cannot|can't|won't) (make|create|generate)/i
  ];

  return !roboticPatterns.some(pattern => pattern.test(text));
}

function hasRobotWords(text: string): boolean {
  const robotWords = [
    'delve',
    'utilize',
    'facilitate',
    'leverage',
    'optimize',
    'synergy',
    'paradigm shift',
    'cutting-edge',
    'revolutionize',
    'next level'
  ];

  const lowerText = text.toLowerCase();
  return robotWords.some(word => lowerText.includes(word.toLowerCase()));
}

function hasStrongOpening(text: string): boolean {
  const firstSentence = text.split(/[.!?]/)[0];

  if (!firstSentence || firstSentence.length < 10) {
    return false;
  }

  const weakOpenings = [
    /^(so|well|umm|anyway)/i,
    /^(this is|this post|here is)/i,
    /^(today|right now)/i
  ];

  return !weakOpenings.some(pattern => pattern.test(firstSentence));
}

function hasExcessiveRepetition(text: string): boolean {
  const words = text.toLowerCase().split(/\s+/);
  const wordCounts: Record<string, number> = {};

  words.forEach(word => {
    if (word.length > 4) {
      wordCounts[word] = (wordCounts[word] || 0) + 1;
    }
  });

  const maxCount = Math.max(...Object.values(wordCounts));
  return maxCount > 5;
}

function isSubtleCTA(cta: string): boolean {
  const aggressivePhrases = [
    /click now/i,
    /buy now/i,
    /limited time/i,
    /don't miss/i,
    /act fast/i,
    /hurry/i,
    /!!!+/
  ];

  return !aggressivePhrases.some(pattern => pattern.test(cta));
}

function isViralTone(text: string): boolean {
  const sentences = text.split(/[.!?]/).filter(s => s.trim().length > 0);

  if (sentences.length === 0) return false;

  const avgLength = text.length / sentences.length;
  return avgLength < 100;
}

function hasStrongHook(text: string): boolean {
  const firstSentence = text.split(/[.!?]/)[0];

  if (!firstSentence) return false;

  const hookIndicators = [
    /!/,
    /\?/,
    /^(wait|stop|omg|breaking|alert)/i,
    /^(you won't believe|did you know|guess what)/i
  ];

  return hookIndicators.some(pattern => pattern.test(firstSentence));
}

export function parseContentOutput(rawText: string): Partial<ContentOutput> {
  const lines = rawText.split('\n');
  const output: Partial<ContentOutput> = {};

  let currentSection: string | null = null;
  let currentContent: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.match(/^TITLE:/i)) {
      if (currentSection) {
        saveSection(output, currentSection, currentContent);
      }
      currentSection = 'title';
      currentContent = [trimmed.replace(/^TITLE:/i, '').trim()];
    } else if (trimmed.match(/^TEXT:/i)) {
      if (currentSection) {
        saveSection(output, currentSection, currentContent);
      }
      currentSection = 'text';
      currentContent = [trimmed.replace(/^TEXT:/i, '').trim()];
    } else if (trimmed.match(/^STORY:/i)) {
      if (currentSection) {
        saveSection(output, currentSection, currentContent);
      }
      currentSection = 'story';
      currentContent = [trimmed.replace(/^STORY:/i, '').trim()];
    } else if (trimmed.match(/^SCRIPT:/i)) {
      if (currentSection) {
        saveSection(output, currentSection, currentContent);
      }
      currentSection = 'script';
      currentContent = [trimmed.replace(/^SCRIPT:/i, '').trim()];
    } else if (trimmed.match(/^CAPTION:/i)) {
      if (currentSection) {
        saveSection(output, currentSection, currentContent);
      }
      currentSection = 'caption';
      currentContent = [trimmed.replace(/^CAPTION:/i, '').trim()];
    } else if (trimmed.match(/^CTA:/i)) {
      if (currentSection) {
        saveSection(output, currentSection, currentContent);
      }
      currentSection = 'cta';
      currentContent = [trimmed.replace(/^CTA:/i, '').trim()];
    } else if (trimmed.match(/^NOTES:/i)) {
      if (currentSection) {
        saveSection(output, currentSection, currentContent);
      }
      currentSection = 'notes';
      currentContent = [trimmed.replace(/^NOTES:/i, '').trim()];
    } else if (trimmed.length > 0 && currentSection) {
      currentContent.push(trimmed);
    }
  }

  if (currentSection) {
    saveSection(output, currentSection, currentContent);
  }

  return output;
}

function saveSection(
  output: Partial<ContentOutput>,
  section: string,
  content: string[]
) {
  const text = content.join('\n').trim();
  if (text.length > 0) {
    (output as any)[section] = text;
  }
}
