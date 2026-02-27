# n8n Workflows Repo (Secure)

This repository stores reusable n8n workflows **without leaking credentials**.

## Included Workflows
1. `workflows/gmail_auto_reply.workflow.json`
   - Polls Gmail inbox
   - Prepares safe auto-replies
   - Sends reply via Gmail node

2. `workflows/customer_support_triage.workflow.json`
   - Receives support tickets via webhook
   - Classifies priority and assigns SLA/team
   - Stores ticket in MongoDB
   - Responds with triage summary

## Security Rules
- Never commit `.env` or raw credential dumps.
- Never commit raw workflow exports directly from n8n.
- Only commit sanitized workflows.

## How to Import
1. Open n8n -> **Workflows** -> **Import from File**.
2. Select one of the files in `workflows/`.
3. Re-bind credentials manually in n8n UI:
   - Gmail OAuth2 credential for Gmail nodes
   - MongoDB credential for Mongo nodes
4. Activate workflow.

## Sanitize Existing Workflow Before Commit
Put your raw export in `exports/raw/` (git-ignored), then run:

```bash
node scripts/sanitize-workflow.js exports/raw/my_workflow.json workflows/my_workflow.workflow.json
```

## Git Quick Start
```bash
git init
git add .
git commit -m "feat: add secure n8n workflows and sanitizer"
```
