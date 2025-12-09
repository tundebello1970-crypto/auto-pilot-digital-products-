# Autopilot Digital Products — Starter (S3 + SendGrid)

This starter is the same Next.js skeleton but with production-ready integrations for:
- AWS S3 (presigned download links)
- SendGrid (transactional emails)
- Stripe (checkout + webhook skeleton)

## Quick start
1. unzip this archive
2. `npm install`
3. copy `.env.example` to `.env.local` and fill keys:
   - AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, S3_BUCKET
   - STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET
   - SENDGRID_API_KEY, FROM_EMAIL
4. `npm run dev`

## Deploy notes
- For Vercel, set the environment variables in the dashboard.
- Ensure the Stripe webhook endpoint is configured using the full deployed URL `/api/webhook`.
- For local webhook testing use `stripe listen --forward-to localhost:3000/api/webhook`.

## S3 setup
- Create an S3 bucket (private).
- Upload your product files under a folder like `uploads/batch-009/`.
- Product `formats[].file_key` values should be the S3 object key, e.g. `uploads/batch-009/talking-calabash.pdf`.

## Security
- Presigned URLs are time-limited (configurable).
- Keep AWS & SendGrid keys secret.
- Add admin authentication before exposing upload endpoints in production.

