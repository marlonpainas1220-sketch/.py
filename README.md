# Content Command Tower

A personal web application and automation system for AI-powered content production with complete profile isolation.

## Overview

This system acts as a "Command Tower" for automated content generation, combining a Next.js web interface with n8n automation workflows. It manages two completely independent content profiles with strict isolation.

### Key Features

- **Profile Isolation**: Two completely separate profiles with independent prompts, memory, and logic
- **AI Content Generation**: OpenAI-powered content creation with quality validation
- **n8n Automation**: Workflow orchestration for scheduling and delivery
- **WhatsApp Delivery**: All content delivered via WhatsApp as final output
- **Quality Control**: Automatic validation with retry logic
- **Web Dashboard**: Control center for manual content generation

## System Architecture

```
┌─────────────────┐
│   Next.js Web   │
│   Application   │
│  (Port 3000)    │
└────────┬────────┘
         │
         │ API Calls
         │
┌────────▼────────┐       ┌──────────────┐
│  AI Engine      │◄──────┤  OpenAI API  │
│  (Content Gen)  │       └──────────────┘
└────────┬────────┘
         │
         │ Webhooks
         │
┌────────▼────────┐       ┌──────────────┐
│   n8n Engine    │──────►│  WhatsApp    │
│  (Port 5678)    │       │  Delivery    │
└─────────────────┘       └──────────────┘
```

## Profile System

### Profile A: AI Influencer

A virtual AI influencer with carefully crafted persona.

**Characteristics:**
- Confident, elegant, subtly provocative
- Magnetic but never vulgar
- Calm authority with human-like language
- Visual and narrative consistency

**Personality Modes:**
- Mode A (Soft Power): Elegant, refined, subtle
- Mode B (Aggressive Magnetic): Bold, commanding, direct

**Boldness Scale:** 1-10

**Brand Phrases:** (max one per content)
- "Not everything needs to be said."
- "Presence doesn't need explanation."
- "Some things are felt."

**Content Types:**
- Feed posts
- Story text
- Video scripts (Reels/TikTok)
- Captions
- Subtle CTAs

### Profile B: Gossip Page

A digital gossip page with viral sarcastic tone.

**Characteristics:**
- NO human persona
- Sarcastic, ironic, punchy
- Screenshot-friendly format
- Viral potential focus

**Content Types:**
- Bold headlines
- Main gossip text
- Story versions
- Strong hooks

## Tech Stack

- **Frontend/Backend:** Next.js 14 (App Router)
- **Language:** TypeScript
- **AI:** OpenAI GPT-4
- **Automation:** n8n
- **Styling:** Tailwind CSS
- **Validation:** Zod
- **Container:** Docker + Docker Compose
- **Runtime:** Node.js 22

## Installation

### Prerequisites

- Node.js 22+
- Docker and Docker Compose
- OpenAI API key
- WhatsApp Business API credentials (for n8n)

### Quick Start

1. Clone the repository
```bash
git clone <repository-url>
cd content-command-tower
```

2. Install dependencies
```bash
npm install
```

3. Configure environment
```bash
cp .env.example .env
# Edit .env with your API keys
```

4. Start with Docker
```bash
npm run docker:up
```

5. Access applications
- Web App: http://localhost:3000
- n8n: http://localhost:5678 (admin/admin)

### Manual Setup (Without Docker)

1. Install dependencies
```bash
npm install
```

2. Configure environment
```bash
cp .env.example .env
```

3. Run development server
```bash
npm run dev
```

4. Set up n8n separately
```bash
npx n8n
```

## Configuration

### Environment Variables

```bash
# OpenAI
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-4-turbo-preview

# n8n
N8N_WEBHOOK_URL=http://localhost:5678/webhook
N8N_API_KEY=your_n8n_api_key

# WhatsApp
WHATSAPP_RECIPIENT_NUMBER=+1234567890

# App
NODE_ENV=development
PORT=3000
```

### Profile Configuration

Edit profile settings in `src/config/profiles.ts`:

```typescript
export const PROFILES: Record<string, ProfileConfig> = {
  AI_INFLUENCER: {
    personality: {
      mode: 'A',
      boldnessLevel: 5,
      brandPhrases: [...]
    }
  }
}
```

## Usage

### Web Interface

1. Navigate to http://localhost:3000
2. Select profile (AI Influencer or Gossip Page)
3. Choose content mode (post, story, script, full_package)
4. Configure personality settings (for AI Influencer)
5. Optionally add topic or custom instructions
6. Click "Generate Content"
7. Review, copy, and use the output

### API Endpoints

#### Generate Content
```bash
POST /api/generate
Content-Type: application/json

{
  "profileId": "AI_INFLUENCER",
  "mode": "post",
  "topic": "Confidence in silence",
  "personalityMode": "A",
  "boldnessLevel": 7
}
```

#### Get Profiles
```bash
GET /api/profiles
```

#### n8n Webhook
```bash
POST /api/webhook/n8n
Authorization: Bearer YOUR_N8N_API_KEY

{
  "action": "generate_content",
  "data": {
    "profileId": "GOSSIP_PAGE",
    "mode": "story"
  }
}
```

### n8n Workflows

1. Access n8n at http://localhost:5678
2. Import workflows from `n8n-workflows/` directory
3. Configure credentials (OpenAI, WhatsApp)
4. Activate workflows
5. Test with manual triggers or wait for schedule

See `n8n-workflows/README.md` for detailed workflow documentation.

## Content Modes

### Post
Standard social media post with title, text, caption, and CTA.

### Story
Short-form story content optimized for Instagram/Facebook stories.

### Script
Video script for Reels/TikTok with scene directions and production notes.

### Full Package
Complete content bundle with all applicable formats.

## Quality Control

The system automatically validates generated content for:

- Natural human language
- Strong opening impact
- Appropriate length
- Profile-specific requirements
- Absence of robotic phrases
- Proper tone and style
- Subtle CTAs

Failed validations trigger automatic regeneration (up to 2 retries).

## Output Format

All content follows strict formatting:

```
TITLE:
[Title text]

TEXT:
[Main content]

STORY:
[Story version]

SCRIPT:
[Video script]

CAPTION:
[Social media caption]

CTA:
[Call to action]

NOTES:
[Production notes]
```

## Project Structure

```
.
├── src/
│   ├── app/                 # Next.js app router
│   │   ├── api/            # API routes
│   │   │   ├── generate/   # Content generation
│   │   │   ├── profiles/   # Profile management
│   │   │   └── webhook/    # n8n webhooks
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   ├── components/         # React components
│   │   ├── ContentForm.tsx
│   │   └── ContentDisplay.tsx
│   ├── config/             # Configuration
│   │   ├── profiles.ts     # Profile definitions
│   │   └── prompts.ts      # Prompt templates
│   ├── lib/                # Core libraries
│   │   ├── ai-engine.ts    # AI generation engine
│   │   └── validation.ts   # Content validation
│   └── types/              # TypeScript types
│       └── index.ts
├── n8n-workflows/          # n8n workflow templates
├── docker/                 # Docker configurations
├── public/                 # Static assets
├── docker-compose.yml      # Container orchestration
├── Dockerfile              # Application container
└── package.json            # Dependencies
```

## Development

### Running Tests
```bash
npm test
```

### Linting
```bash
npm run lint
```

### Building for Production
```bash
npm run build
npm run start
```

### Docker Development
```bash
# Start services
npm run docker:up

# View logs
npm run docker:logs

# Stop services
npm run docker:down
```

## Troubleshooting

### Content Generation Fails
- Check OpenAI API key is valid
- Verify API rate limits
- Review validation errors in response

### n8n Webhook Not Working
- Confirm n8n is running (port 5678)
- Check webhook URL in environment
- Verify API key authentication

### WhatsApp Delivery Issues
- Validate WhatsApp credentials in n8n
- Check recipient number format
- Review n8n execution logs

### Docker Issues
- Ensure Docker daemon is running
- Check port conflicts (3000, 5678)
- Review container logs

## Security Considerations

- Store API keys in environment variables only
- Never commit `.env` file
- Use API key authentication for webhooks
- Validate all inputs with Zod schemas
- Sanitize content before delivery

## Extending the System

### Adding New Profiles

1. Define profile in `src/config/profiles.ts`
2. Create system prompt template
3. Add validation rules in `src/lib/validation.ts`
4. Update TypeScript types
5. Add UI options in components

### Adding New Content Modes

1. Define mode in `src/config/prompts.ts`
2. Add mode to TypeScript types
3. Update validation logic
4. Add UI selection option

### Custom Integrations

The system is designed for extensibility:
- Add new delivery channels in n8n
- Integrate with other automation tools
- Extend API with custom endpoints
- Build additional UI features

## Performance Optimization

- Content is validated before delivery
- Retry logic prevents wasted generations
- Docker containers for consistent deployment
- Caching layer available via Redis

## License

Private personal use system.

## Support

For issues or questions, review the documentation or check system logs.

## Credits

Built with Next.js, OpenAI, n8n, and Docker.
