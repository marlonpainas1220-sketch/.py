// Core Types for Content Command Tower

export type ProfileType = 'AI_INFLUENCER' | 'GOSSIP_PAGE';

export type ContentMode = 'post' | 'story' | 'script' | 'full_package';

export type PersonalityMode = 'A' | 'B'; // Soft Power vs Aggressive Magnetic

export interface ProfileConfig {
  id: ProfileType;
  name: string;
  description: string;
  personality?: {
    mode: PersonalityMode;
    boldnessLevel: number; // 1-10
    brandPhrases: string[];
  };
  enabled: boolean;
}

export interface ContentRequest {
  profileId: ProfileType;
  mode: ContentMode;
  topic?: string;
  customPrompt?: string;
  personalityMode?: PersonalityMode;
  boldnessLevel?: number;
}

export interface ContentOutput {
  title?: string;
  text: string;
  story?: string;
  script?: string;
  caption?: string;
  cta?: string;
  notes?: string;
  metadata: {
    profileId: ProfileType;
    mode: ContentMode;
    generatedAt: string;
    validated: boolean;
    validationErrors?: string[];
  };
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export interface ProfileMemory {
  profileId: ProfileType;
  evolutionData: {
    toneAdjustments: string[];
    successfulPatterns: string[];
    lastUpdated: string;
  };
}

export interface WhatsAppPayload {
  recipient: string;
  content: ContentOutput;
  profileId: ProfileType;
}

export interface N8NWebhookPayload {
  action: 'generate_content' | 'send_to_whatsapp';
  data: ContentRequest | WhatsAppPayload;
}
