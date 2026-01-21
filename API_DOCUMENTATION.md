# API Documentation

Complete API reference for the Content Command Tower system.

## Base URL

```
Development: http://localhost:3000
Production: https://your-domain.com
```

## Authentication

Most endpoints are public for personal use. The n8n webhook endpoint requires API key authentication.

### API Key Authentication

```http
Authorization: Bearer YOUR_N8N_API_KEY
```

## Endpoints

### 1. Generate Content

Generate AI-powered content for a specific profile.

**Endpoint:** `POST /api/generate`

**Headers:**
```http
Content-Type: application/json
```

**Request Body:**

```typescript
{
  profileId: "AI_INFLUENCER" | "GOSSIP_PAGE",    // Required
  mode: "post" | "story" | "script" | "full_package",  // Required
  topic?: string,                                 // Optional
  customPrompt?: string,                          // Optional
  personalityMode?: "A" | "B",                    // Optional (AI_INFLUENCER only)
  boldnessLevel?: number                          // Optional (1-10, AI_INFLUENCER only)
}
```

**Response:**

```typescript
{
  success: boolean,
  data?: {
    title?: string,
    text: string,
    story?: string,
    script?: string,
    caption?: string,
    cta?: string,
    notes?: string,
    metadata: {
      profileId: string,
      mode: string,
      generatedAt: string,
      validated: boolean,
      validationErrors?: string[]
    }
  },
  error?: string,
  details?: object
}
```

**Example Request:**

```bash
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "profileId": "AI_INFLUENCER",
    "mode": "post",
    "topic": "Confidence in silence",
    "personalityMode": "A",
    "boldnessLevel": 7
  }'
```

**Example Response (Success):**

```json
{
  "success": true,
  "data": {
    "title": "The Power of Quiet Confidence",
    "text": "Some presences don't announce themselves...",
    "caption": "Confidence whispers.",
    "cta": "What do you think?",
    "metadata": {
      "profileId": "AI_INFLUENCER",
      "mode": "post",
      "generatedAt": "2024-01-21T12:00:00.000Z",
      "validated": true
    }
  }
}
```

**Example Response (Validation Error):**

```json
{
  "success": true,
  "data": {
    "text": "...",
    "metadata": {
      "validated": false,
      "validationErrors": [
        "Language does not sound natural or human enough",
        "Opening could be more impactful"
      ]
    }
  }
}
```

**Error Responses:**

```json
// 400 Bad Request - Invalid input
{
  "success": false,
  "error": "Invalid request data",
  "details": [
    {
      "path": ["profileId"],
      "message": "Invalid enum value"
    }
  ]
}

// 500 Internal Server Error - Generation failed
{
  "success": false,
  "error": "Content generation failed",
  "message": "OpenAI API error: ..."
}
```

---

### 2. Get Profiles

Retrieve all available profiles and their configurations.

**Endpoint:** `GET /api/profiles`

**Headers:**
```http
Content-Type: application/json
```

**Response:**

```typescript
{
  success: boolean,
  profiles: Array<{
    id: string,
    name: string,
    description: string,
    personality?: {
      mode: "A" | "B",
      boldnessLevel: number,
      brandPhrases: string[]
    },
    enabled: boolean
  }>
}
```

**Example Request:**

```bash
curl http://localhost:3000/api/profiles
```

**Example Response:**

```json
{
  "success": true,
  "profiles": [
    {
      "id": "AI_INFLUENCER",
      "name": "AI Influencer",
      "description": "Virtual AI influencer with magnetic personality",
      "personality": {
        "mode": "A",
        "boldnessLevel": 5,
        "brandPhrases": [
          "Not everything needs to be said.",
          "Presence doesn't need explanation."
        ]
      },
      "enabled": true
    },
    {
      "id": "GOSSIP_PAGE",
      "name": "Gossip Page",
      "description": "Digital gossip page with viral sarcastic tone",
      "enabled": true
    }
  ]
}
```

---

### 3. n8n Webhook

Process automation requests from n8n workflows.

**Endpoint:** `POST /api/webhook/n8n`

**Authentication:** Required

**Headers:**
```http
Content-Type: application/json
Authorization: Bearer YOUR_N8N_API_KEY
```

**Request Body:**

```typescript
{
  action: "generate_content",
  data: {
    profileId: "AI_INFLUENCER" | "GOSSIP_PAGE",
    mode: "post" | "story" | "script" | "full_package",
    topic?: string,
    customPrompt?: string,
    personalityMode?: "A" | "B",
    boldnessLevel?: number
  }
}
```

**Response:**

```typescript
{
  success: boolean,
  action: string,
  content?: ContentOutput,
  error?: string
}
```

**Example Request:**

```bash
curl -X POST http://localhost:3000/api/webhook/n8n \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-api-key" \
  -d '{
    "action": "generate_content",
    "data": {
      "profileId": "GOSSIP_PAGE",
      "mode": "story",
      "topic": "Latest celebrity news"
    }
  }'
```

**Example Response:**

```json
{
  "success": true,
  "action": "generate_content",
  "content": {
    "title": "Breaking: You Won't Believe This",
    "text": "...",
    "story": "...",
    "metadata": {
      "profileId": "GOSSIP_PAGE",
      "mode": "story",
      "generatedAt": "2024-01-21T12:00:00.000Z",
      "validated": true
    }
  }
}
```

**Error Responses:**

```json
// 401 Unauthorized - Missing or invalid API key
{
  "success": false,
  "error": "Unauthorized"
}

// 400 Bad Request - Unknown action
{
  "success": false,
  "error": "Unknown action"
}
```

---

## Data Models

### ContentRequest

```typescript
interface ContentRequest {
  profileId: 'AI_INFLUENCER' | 'GOSSIP_PAGE';
  mode: 'post' | 'story' | 'script' | 'full_package';
  topic?: string;
  customPrompt?: string;
  personalityMode?: 'A' | 'B';
  boldnessLevel?: number; // 1-10
}
```

### ContentOutput

```typescript
interface ContentOutput {
  title?: string;
  text: string;
  story?: string;
  script?: string;
  caption?: string;
  cta?: string;
  notes?: string;
  metadata: {
    profileId: string;
    mode: string;
    generatedAt: string;
    validated: boolean;
    validationErrors?: string[];
  };
}
```

### ProfileConfig

```typescript
interface ProfileConfig {
  id: 'AI_INFLUENCER' | 'GOSSIP_PAGE';
  name: string;
  description: string;
  personality?: {
    mode: 'A' | 'B';
    boldnessLevel: number;
    brandPhrases: string[];
  };
  enabled: boolean;
}
```

---

## Content Modes

### Post
Standard social media post.

**Returns:**
- title
- text
- caption
- cta
- notes

### Story
Short-form story content.

**Returns:**
- title
- text
- notes

### Script
Video script for Reels/TikTok.

**Returns:**
- title
- script
- text (caption)
- cta
- notes

### Full Package
Complete content bundle.

**Returns:**
- All applicable fields

---

## Validation Rules

### AI Influencer

- Natural human language required
- No robotic phrases (delve, utilize, leverage, etc.)
- Strong opening required
- No excessive word repetition (max 5 times)
- Subtle CTAs only
- Min 10 characters, max 5000 characters

### Gossip Page

- Viral tone required
- Screenshot-friendly length (max 500 chars for main text)
- Strong hook mandatory
- Min 10 characters, max 5000 characters

---

## Error Codes

| Code | Meaning |
|------|---------|
| 400 | Bad Request - Invalid input data |
| 401 | Unauthorized - Missing or invalid API key |
| 500 | Internal Server Error - Generation or processing failed |

---

## Rate Limiting

No rate limiting implemented for personal use. Monitor OpenAI API usage and costs.

---

## Best Practices

### Request Optimization

1. **Be specific with topics:** Better results with clear topics
2. **Use custom prompts sparingly:** Override only when necessary
3. **Leverage personality modes:** Switch between A/B for variety
4. **Adjust boldness dynamically:** Match content to audience

### Error Handling

1. **Always check success field:** Don't assume success
2. **Handle validation errors:** Content may be generated but not validated
3. **Retry on 500 errors:** Temporary API issues may resolve
4. **Log failed requests:** Track patterns in failures

### Performance

1. **Content generation takes 10-30 seconds:** Set appropriate timeouts
2. **Retry logic built-in:** Up to 2 automatic retries on validation failure
3. **Parallel requests supported:** Generate for multiple profiles simultaneously

---

## Integration Examples

### JavaScript/TypeScript

```typescript
async function generateContent(request: ContentRequest) {
  const response = await fetch('http://localhost:3000/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error('Generation failed');
  }

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.error);
  }

  return data.data;
}
```

### Python

```python
import requests

def generate_content(profile_id, mode, topic=None):
    url = 'http://localhost:3000/api/generate'

    payload = {
        'profileId': profile_id,
        'mode': mode,
    }

    if topic:
        payload['topic'] = topic

    response = requests.post(url, json=payload)
    response.raise_for_status()

    data = response.json()

    if not data['success']:
        raise Exception(data['error'])

    return data['data']
```

### cURL

```bash
# Generate AI Influencer post
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "profileId": "AI_INFLUENCER",
    "mode": "post",
    "topic": "Your topic here",
    "personalityMode": "A",
    "boldnessLevel": 5
  }'

# Generate Gossip Page story
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "profileId": "GOSSIP_PAGE",
    "mode": "story",
    "topic": "Breaking news"
  }'

# Get available profiles
curl http://localhost:3000/api/profiles
```

---

## Testing

### Postman Collection

Import this collection for easy testing:

```json
{
  "info": {
    "name": "Content Command Tower",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Generate AI Influencer Post",
      "request": {
        "method": "POST",
        "header": [{"key": "Content-Type", "value": "application/json"}],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"profileId\": \"AI_INFLUENCER\",\n  \"mode\": \"post\",\n  \"topic\": \"Test topic\"\n}"
        },
        "url": "http://localhost:3000/api/generate"
      }
    }
  ]
}
```

---

## Changelog

### Version 1.0.0
- Initial API release
- Generate content endpoint
- Get profiles endpoint
- n8n webhook endpoint
- Profile isolation system
- Quality validation

---

## Support

For issues or questions, refer to:
- Main documentation: README.md
- Setup guide: SETUP_GUIDE.md
- Architecture: ARCHITECTURE.md
