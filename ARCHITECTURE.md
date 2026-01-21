# System Architecture

## Overview

Content Command Tower is designed as a personal automation system with strict separation of concerns and complete profile isolation.

## Core Principles

1. **Profile Isolation**: Profiles never share prompts, memory, or logic
2. **Simplicity**: Readable, maintainable code over enterprise complexity
3. **Automation First**: n8n orchestrates, Web App controls
4. **Final Output**: All content is ready to post immediately
5. **WhatsApp as Channel**: Delivery only, no processing

## Architecture Layers

### Layer 1: Web Application (Next.js)

**Purpose**: Control center and API gateway

**Components:**
- React UI for manual content generation
- API routes for content generation
- Webhook endpoints for n8n integration
- Profile configuration management

**Key Files:**
- `src/app/page.tsx` - Main UI
- `src/app/api/generate/route.ts` - Content generation endpoint
- `src/app/api/webhook/n8n/route.ts` - n8n webhook handler
- `src/components/*` - React components

**Responsibilities:**
- User interface
- API request handling
- Input validation
- Response formatting

### Layer 2: AI Engine

**Purpose**: Content generation and quality control

**Components:**
- OpenAI integration
- Profile-specific prompt management
- Content validation
- Retry logic

**Key Files:**
- `src/lib/ai-engine.ts` - Core AI engine
- `src/lib/validation.ts` - Quality control
- `src/config/profiles.ts` - Profile definitions
- `src/config/prompts.ts` - Prompt templates

**Responsibilities:**
- AI content generation
- Profile isolation enforcement
- Quality validation
- Automatic regeneration on failures

### Layer 3: Automation Engine (n8n)

**Purpose**: Workflow orchestration and delivery

**Components:**
- Webhook triggers
- HTTP request nodes
- WhatsApp integration
- Scheduling logic

**Key Files:**
- `n8n-workflows/content-generation-workflow.json`
- `n8n-workflows/scheduled-content-workflow.json`

**Responsibilities:**
- Workflow automation
- Content delivery to WhatsApp
- Scheduled content generation
- Error handling and retries

### Layer 4: Data Layer

**Purpose**: Configuration and state management

**Components:**
- Environment configuration
- Profile definitions
- Validation rules
- Type definitions

**Key Files:**
- `src/types/index.ts` - TypeScript types
- `src/config/*` - Configuration files
- `.env` - Environment variables

**Responsibilities:**
- Type safety
- Configuration management
- Data validation schemas

## Data Flow

### Manual Content Generation

```
User Input (Web UI)
    ↓
ContentForm Component
    ↓
POST /api/generate
    ↓
Request Validation (Zod)
    ↓
AI Engine
    ↓
Profile-Specific Prompt Assembly
    ↓
OpenAI API Call
    ↓
Response Parsing
    ↓
Content Validation
    ↓ (if invalid)
Retry (max 2)
    ↓ (if valid)
Response to User
    ↓
ContentDisplay Component
```

### Automated Workflow (n8n)

```
Schedule Trigger (n8n)
    ↓
Profile Selection
    ↓
Webhook POST to n8n content generation
    ↓
POST /api/webhook/n8n
    ↓
AI Engine
    ↓
Content Generation
    ↓
Return to n8n
    ↓
Format for WhatsApp
    ↓
Send to WhatsApp
    ↓
Delivery Confirmation
```

## Profile Isolation Strategy

### Complete Separation

Each profile has:
- Independent system prompts
- Separate validation rules
- Isolated personality settings
- Distinct content formatting

### Implementation

**AI Influencer:**
```typescript
- System prompt with personality modes
- Boldness scale (1-10)
- Brand phrase rotation
- Human language validation
- Subtle CTA enforcement
```

**Gossip Page:**
```typescript
- System prompt for viral tone
- No personality configuration
- Screenshot-friendly formatting
- Strong hook validation
- Sarcastic tone enforcement
```

### Memory Isolation

Profiles maintain separate:
- Evolution tracking
- Successful pattern memory
- Tone adjustments
- Style refinements

(Memory system is designed but can be extended with database integration)

## API Design

### RESTful Endpoints

**POST /api/generate**
- Generate content for any profile
- Accepts profile-specific parameters
- Returns validated content

**GET /api/profiles**
- List available profiles
- Returns profile configurations

**POST /api/webhook/n8n**
- n8n webhook integration
- Authenticated with API key
- Processes automation requests

### Request/Response Schema

All APIs use Zod for validation:
```typescript
GenerateRequestSchema
  → profileId: enum
  → mode: enum
  → optional: topic, customPrompt, personalityMode, boldnessLevel
```

## Validation System

### Multi-Level Validation

1. **Input Validation** (Zod schemas)
   - Type checking
   - Required field validation
   - Enum validation

2. **Content Validation** (Custom logic)
   - Natural language checks
   - Profile-specific rules
   - Length validation
   - Tone validation

3. **Quality Control** (AI Engine)
   - Automatic retry on failure
   - Max 2 regeneration attempts
   - Error tracking

### Validation Rules

**AI Influencer:**
- Natural human language required
- No robotic phrases
- Strong opening
- No excessive repetition
- Subtle CTAs only

**Gossip Page:**
- Viral tone required
- Screenshot-friendly length
- Strong hook mandatory
- Punchy sentences

## Error Handling

### Strategy

1. Validation errors → 400 Bad Request
2. Generation failures → Automatic retry (2x)
3. API errors → 500 Internal Server Error
4. All errors logged with context

### User Feedback

- Web UI shows validation errors
- n8n workflows handle errors gracefully
- WhatsApp receives only successful content

## Security

### Authentication

- n8n webhooks use API key authentication
- Environment variables for secrets
- No client-side API key exposure

### Data Validation

- All inputs validated with Zod
- Content sanitization before delivery
- Type safety with TypeScript

### Best Practices

- Never commit `.env`
- API keys in environment only
- Input validation at every layer
- Output sanitization before delivery

## Scalability Considerations

### Current Design

- Single instance deployment
- Synchronous content generation
- No database requirement
- Stateless API design

### Future Enhancements

- Redis for caching
- Queue system for batch generation
- Database for memory persistence
- Multi-instance deployment
- CDN for static assets

## Technology Choices

### Next.js 14
- App Router for modern React
- API routes for backend
- Server components for performance
- TypeScript for type safety

### OpenAI
- GPT-4 for quality content
- Configurable model selection
- Retry logic for reliability

### n8n
- Visual workflow builder
- Extensive integrations
- Self-hosted control
- Webhook support

### Docker
- Consistent deployment
- Service isolation
- Easy local development
- Production-ready

## Deployment Architecture

### Docker Compose Setup

```yaml
Services:
  - app (Next.js) → Port 3000
  - n8n → Port 5678
  - redis (optional) → Port 6379

Networks:
  - content-network (bridge)

Volumes:
  - n8n-data (persistent)
  - redis-data (persistent)
```

### Container Communication

- Internal network for service communication
- External ports for web access
- Environment-based configuration
- Volume persistence for data

## Monitoring and Debugging

### Logging

- Console logs for development
- Structured error messages
- n8n execution logs
- Docker container logs

### Debugging Tools

- Next.js dev server with hot reload
- n8n workflow execution viewer
- Browser DevTools for UI
- Docker logs for containers

## Extension Points

### Adding Features

1. **New Profiles**: Add to `src/config/profiles.ts`
2. **New Modes**: Add to `src/config/prompts.ts`
3. **New Validations**: Extend `src/lib/validation.ts`
4. **New Workflows**: Create in n8n interface

### Integration Options

- Add delivery channels in n8n
- Connect external APIs
- Integrate with CMS systems
- Add analytics tracking

## Performance Optimization

### Current Optimizations

- Server-side rendering where appropriate
- Client-side caching
- Efficient validation logic
- Minimal dependencies

### Recommendations

- Implement Redis caching for prompts
- Use CDN for static assets
- Add request rate limiting
- Implement response compression

## Maintenance Considerations

### Regular Tasks

- Update dependencies
- Review and refine prompts
- Monitor AI output quality
- Clean up logs

### Code Quality

- TypeScript for type safety
- ESLint for code standards
- Clear separation of concerns
- Comprehensive comments

This architecture prioritizes simplicity, maintainability, and reliability for personal use while remaining extensible for future enhancements.
