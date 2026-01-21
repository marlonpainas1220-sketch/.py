# n8n Workflow Templates

This directory contains pre-configured n8n workflows for the Content Command Tower system.

## Workflows

### 1. Content Generation and WhatsApp Delivery
**File:** `content-generation-workflow.json`

**Purpose:** Complete workflow that receives content requests, generates content via API, and sends to WhatsApp.

**Flow:**
1. Webhook receives content request
2. Calls Content Generator API
3. Validates success
4. Formats and sends to WhatsApp
5. Returns response

**Required Credentials:**
- HTTP Header Auth (N8N API Key)
- WhatsApp API credentials

**Webhook URL:** `http://your-n8n-instance:5678/webhook/generate-content`

### 2. Scheduled Content Generation
**File:** `scheduled-content-workflow.json`

**Purpose:** Automatically generate content for both profiles on a schedule.

**Schedule:** 3 times daily (9 AM, 3 PM, 9 PM)

**Flow:**
1. Scheduled trigger fires
2. Splits to Profile A and Profile B branches
3. Each triggers the content generation webhook
4. Content is generated and delivered via the main workflow

## Setup Instructions

### Step 1: Import Workflows

1. Open your n8n instance
2. Click "Workflows" → "Import from File"
3. Import both JSON files

### Step 2: Configure Credentials

#### HTTP Header Auth (for API calls)
1. Go to "Credentials" → "Create New"
2. Select "HTTP Header Auth"
3. Name: "N8N API Key"
4. Header Name: `Authorization`
5. Header Value: `Bearer YOUR_N8N_API_KEY`

#### WhatsApp API
1. Go to "Credentials" → "Create New"
2. Select "WhatsApp API"
3. Configure with your WhatsApp Business API credentials

### Step 3: Update Environment Variables

Make sure your Next.js application has these variables set:

```
N8N_WEBHOOK_URL=http://localhost:5678/webhook/generate-content
N8N_API_KEY=your_n8n_api_key_here
WHATSAPP_RECIPIENT_NUMBER=+1234567890
```

### Step 4: Activate Workflows

1. Open each workflow
2. Click "Active" toggle to enable
3. Test with a webhook call

## Testing

### Manual Test via Webhook

```bash
curl -X POST http://localhost:5678/webhook/generate-content \
  -H "Content-Type: application/json" \
  -d '{
    "profileId": "AI_INFLUENCER",
    "mode": "post",
    "topic": "Confidence in silence"
  }'
```

### Test from Web App

Use the web interface at `http://localhost:3000` to generate content. The workflow will be triggered automatically if integrated.

## Customization

### Modify Schedule

Edit the `cronExpression` in the scheduled workflow:
- Current: `0 9,15,21 * * *` (9 AM, 3 PM, 9 PM daily)
- Format: minute hour day month weekday

Examples:
- Every hour: `0 * * * *`
- Twice daily: `0 9,18 * * *`
- Weekdays only: `0 9 * * 1-5`

### Add More Profiles

To support additional profiles:
1. Add a new "Set" node for the profile
2. Connect it to the content generation trigger
3. Update profile configurations in the Next.js app

## Troubleshooting

### Webhook not responding
- Check n8n is running
- Verify webhook path matches configuration
- Check firewall/network settings

### WhatsApp delivery fails
- Verify WhatsApp credentials
- Check recipient number format
- Review n8n execution logs

### Content validation errors
- Check API logs for validation details
- Adjust profile settings if needed
- Review generated content in web interface

## Architecture Notes

- n8n acts as the automation and orchestration layer
- Next.js API handles all AI generation and validation
- WhatsApp is purely a delivery channel
- Profiles remain completely isolated throughout the workflow
