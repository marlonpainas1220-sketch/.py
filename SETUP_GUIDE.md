# Setup Guide - Content Command Tower

Complete step-by-step guide to get your Content Command Tower running.

## Prerequisites Checklist

Before starting, ensure you have:

- [ ] Node.js 22 or higher installed
- [ ] Docker and Docker Compose installed
- [ ] OpenAI API key with GPT-4 access
- [ ] WhatsApp Business API credentials (for n8n integration)
- [ ] Git installed
- [ ] Text editor (VS Code recommended)

## Part 1: Initial Setup

### Step 1: Clone and Install

```bash
# Navigate to your projects directory
cd ~/projects

# Clone the repository (or extract if downloaded)
cd content-command-tower

# Install Node.js dependencies
npm install
```

### Step 2: Environment Configuration

```bash
# Copy the example environment file
cp .env.example .env

# Edit the .env file
nano .env  # or use your preferred editor
```

Configure these required variables:

```bash
# OpenAI Configuration
OPENAI_API_KEY=sk-your-actual-api-key-here
OPENAI_MODEL=gpt-4-turbo-preview

# n8n Configuration (use these for local development)
N8N_WEBHOOK_URL=http://localhost:5678/webhook
N8N_API_KEY=create-a-random-secure-key-here

# WhatsApp Configuration
WHATSAPP_RECIPIENT_NUMBER=+1234567890

# Application Settings
NODE_ENV=development
PORT=3000

# Profile Names (optional, defaults are fine)
PROFILE_A_NAME=AI_Influencer
PROFILE_B_NAME=Gossip_Page
```

**Important Notes:**
- Get your OpenAI API key from https://platform.openai.com/api-keys
- For N8N_API_KEY, generate a random string (e.g., use `openssl rand -hex 32`)
- WhatsApp number should be in international format with + prefix

### Step 3: Verify Installation

```bash
# Check Node.js version
node --version  # Should be 22.x or higher

# Check Docker
docker --version
docker-compose --version

# Verify dependencies installed
npm list --depth=0
```

## Part 2: Running the Application

### Option A: Docker (Recommended for Production)

```bash
# Start all services with Docker Compose
npm run docker:up

# Wait for services to start (30-60 seconds)
# Watch the logs
npm run docker:logs

# Verify services are running
docker ps
```

You should see three containers:
- `content-command-tower` (Next.js app)
- `n8n-automation` (n8n)
- `content-redis` (Redis)

**Access Points:**
- Web App: http://localhost:3000
- n8n: http://localhost:5678

### Option B: Manual Development Mode

**Terminal 1 - Next.js App:**
```bash
npm run dev
```

**Terminal 2 - n8n:**
```bash
npx n8n
```

Wait for both services to start, then access:
- Web App: http://localhost:3000
- n8n: http://localhost:5678

## Part 3: n8n Configuration

### Step 1: Initial n8n Setup

1. Open http://localhost:5678 in your browser
2. Create an account:
   - Email: your-email@example.com
   - Password: (create a secure password)
3. Complete the welcome wizard

### Step 2: Import Workflows

1. In n8n, click **Workflows** in the sidebar
2. Click **Import from File**
3. Navigate to `n8n-workflows/content-generation-workflow.json`
4. Click **Import**
5. Repeat for `n8n-workflows/scheduled-content-workflow.json`

### Step 3: Configure Credentials

#### HTTP Header Auth (for API calls)

1. Click **Credentials** in sidebar
2. Click **Create New Credential**
3. Search for and select **HTTP Header Auth**
4. Fill in:
   - **Credential Name**: N8N API Key
   - **Header Name**: `Authorization`
   - **Header Value**: `Bearer YOUR_N8N_API_KEY_FROM_ENV`
5. Click **Create**

#### WhatsApp API

1. Click **Create New Credential**
2. Search for and select **WhatsApp**
3. Enter your WhatsApp Business API credentials
4. Test the connection
5. Click **Create**

### Step 4: Connect Credentials to Workflows

**Content Generation Workflow:**
1. Open the workflow
2. Click on "Call Content Generator API" node
3. In the credentials section, select "N8N API Key"
4. Click on "Send to WhatsApp" node
5. Select your WhatsApp credentials
6. Click **Save**

### Step 5: Activate Workflows

1. Open "Content Generation and WhatsApp Delivery" workflow
2. Toggle the **Active** switch at the top
3. Open "Scheduled Content Generation" workflow
4. Toggle the **Active** switch
5. Verify both show as "Active"

## Part 4: Testing the System

### Test 1: Manual Web Generation

1. Navigate to http://localhost:3000
2. Select **Profile**: AI Influencer
3. Select **Content Mode**: Post
4. Set **Boldness Level**: 5
5. Enter **Topic**: "Confidence in silence"
6. Click **Generate Content**
7. Wait 10-30 seconds
8. Verify content appears on the right side

**Expected Result:**
- Content displays with title, text, caption, CTA
- Validation status shows as "Validated"
- Content is natural and human-like

### Test 2: Direct API Call

```bash
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "profileId": "GOSSIP_PAGE",
    "mode": "post",
    "topic": "Celebrity scandal"
  }'
```

**Expected Result:**
```json
{
  "success": true,
  "data": {
    "title": "...",
    "text": "...",
    "metadata": {
      "validated": true
    }
  }
}
```

### Test 3: n8n Webhook

```bash
curl -X POST http://localhost:5678/webhook/generate-content \
  -H "Content-Type: application/json" \
  -d '{
    "profileId": "AI_INFLUENCER",
    "mode": "story"
  }'
```

**Expected Result:**
- Content generated
- Sent to WhatsApp
- Check your WhatsApp for the message
- n8n shows successful execution

### Test 4: Profile Isolation

Generate content for both profiles and verify:
- AI Influencer uses confident, elegant tone
- Gossip Page uses sarcastic, punchy tone
- Styles never mix
- Each maintains its personality

## Part 5: Customization

### Customize AI Influencer Personality

Edit `src/config/profiles.ts`:

```typescript
AI_INFLUENCER: {
  personality: {
    mode: 'A',  // or 'B' for more aggressive
    boldnessLevel: 5,  // 1-10
    brandPhrases: [
      // Add your custom phrases here
      "Your custom phrase 1",
      "Your custom phrase 2",
    ]
  }
}
```

Restart the app to apply changes.

### Adjust Scheduled Timing

Edit `n8n-workflows/scheduled-content-workflow.json`:

Find the Schedule Trigger node and modify:
```json
"cronExpression": "0 9,15,21 * * *"
```

Cron format: minute hour day month weekday

Examples:
- Every 2 hours: `0 */2 * * *`
- 3 times daily (9am, 3pm, 9pm): `0 9,15,21 * * *`
- Weekdays only at 10am: `0 10 * * 1-5`

Re-import the workflow in n8n after changes.

### Add Custom Validation Rules

Edit `src/lib/validation.ts`:

Add your rules to the `validateContent` function:

```typescript
// Example: Check for specific keywords
if (content.text.includes('forbidden-word')) {
  errors.push('Content contains forbidden word');
}
```

## Part 6: Troubleshooting

### Issue: "OpenAI API Error"

**Solution:**
1. Verify OPENAI_API_KEY in `.env`
2. Check API key is valid at https://platform.openai.com/api-keys
3. Ensure you have credits/billing set up
4. Verify model name is correct

### Issue: "n8n webhook not responding"

**Solution:**
1. Check n8n is running on port 5678
2. Verify workflow is **Active**
3. Check N8N_WEBHOOK_URL in `.env`
4. Review n8n execution logs for errors

### Issue: "WhatsApp delivery fails"

**Solution:**
1. Verify WhatsApp credentials in n8n
2. Check recipient number format (+1234567890)
3. Test WhatsApp connection in n8n credentials
4. Review n8n workflow execution logs

### Issue: "Content validation fails"

**Solution:**
1. Check the validation errors in the response
2. Review generated content manually
3. Adjust profile settings if needed
4. Try generating again (retry logic should handle it)

### Issue: "Docker containers won't start"

**Solution:**
1. Check ports 3000, 5678, 6379 are not in use
2. Verify Docker daemon is running
3. Check Docker logs: `docker-compose logs`
4. Try: `docker-compose down && docker-compose up -d`

### Issue: "Content sounds robotic"

**Solution:**
1. Review system prompts in `src/config/profiles.ts`
2. Adjust temperature in `src/lib/ai-engine.ts` (default 0.8)
3. Add more natural language examples to prompts
4. Regenerate content multiple times

## Part 7: Production Deployment

### Environment Setup

1. Create production `.env`:
```bash
NODE_ENV=production
OPENAI_API_KEY=your-production-key
N8N_WEBHOOK_URL=https://your-domain.com/webhook
```

2. Update Docker Compose for production:
- Set proper passwords for n8n
- Configure SSL certificates
- Set up reverse proxy (nginx/caddy)

### Build and Deploy

```bash
# Build production images
docker-compose -f docker-compose.yml build

# Start in production mode
docker-compose -f docker-compose.yml up -d

# Check logs
docker-compose logs -f
```

### Security Checklist

- [ ] Strong n8n password set
- [ ] API keys secured in environment
- [ ] Firewall configured
- [ ] SSL/TLS enabled
- [ ] Regular backups configured
- [ ] Monitoring set up

## Part 8: Maintenance

### Daily Tasks
- Check WhatsApp for delivered content
- Review generated content quality
- Monitor for errors in logs

### Weekly Tasks
- Review and refine prompts
- Update boldness/personality settings
- Check API usage and costs

### Monthly Tasks
- Update dependencies: `npm update`
- Review and update workflow schedules
- Backup n8n workflows
- Clean up logs

### Backup Important Files

```bash
# Backup configuration
cp .env .env.backup

# Export n8n workflows
# (Use n8n UI: Workflows → Export)

# Backup custom configurations
tar -czf backup-$(date +%Y%m%d).tar.gz \
  src/config/ \
  .env \
  n8n-workflows/
```

## Getting Help

### Logs Location

- **Next.js**: Console output or Docker logs
- **n8n**: Workflow execution viewer in UI
- **Docker**: `docker-compose logs -f <service-name>`

### Useful Commands

```bash
# View all running containers
docker ps

# View specific service logs
docker-compose logs -f app
docker-compose logs -f n8n

# Restart a service
docker-compose restart app

# Stop all services
docker-compose down

# Start fresh (removes data)
docker-compose down -v
docker-compose up -d
```

### Debug Mode

Enable detailed logging:

```bash
# In .env
NODE_ENV=development
DEBUG=*
```

## Next Steps

Once everything is running:

1. Generate content for both profiles
2. Review and refine prompts based on output
3. Set up scheduled automation
4. Monitor WhatsApp deliveries
5. Iterate on personality settings
6. Build your content library

## Success Checklist

- [ ] Web app accessible at localhost:3000
- [ ] n8n accessible at localhost:5678
- [ ] Both profiles generate unique content
- [ ] Validation system works correctly
- [ ] WhatsApp delivery successful
- [ ] Scheduled automation active
- [ ] Content meets quality standards
- [ ] Both personality modes work for AI Influencer
- [ ] Gossip page maintains viral tone
- [ ] No profile mixing occurs

Congratulations! Your Content Command Tower is operational.
