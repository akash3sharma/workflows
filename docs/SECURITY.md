# Credential Safety Guide

## What this repo protects against
- API keys accidentally committed in workflow JSON
- MongoDB URI with username/password checked into git
- OAuth token leakage in node credentials

## Required practice
1. Export from n8n into `exports/raw/` only.
2. Run sanitizer script before committing.
3. Verify sanitized file has:
   - No `credentials` object on any node
   - No secrets in notes/expressions
4. Commit only files in `workflows/`.

## Recommended checks
- Use pre-commit hook to scan for common secret patterns.
- Keep credential creation only inside n8n UI.
- Rotate keys immediately if a secret is exposed.
