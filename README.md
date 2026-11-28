# Vivaah — Wedding Invitation Platform

Vivaah is a Next.js wedding invitation editor backed by Supabase. The current implementation supports authenticated draft creation, invitation detail updates, photo and music uploads, fixed-price Razorpay order creation, checkout signature verification, and a Razorpay webhook that marks captured payments as paid.

## Requirements

- Node.js 20 or later and npm
- A Supabase project with email/password authentication enabled
- Razorpay test credentials for payment testing
- Vercel CLI for preview deployments

## Local setup

```powershell
npm ci
Copy-Item .env.example .env.local
```

Fill `.env.local` with the Supabase URL, anon key, service-role key, Razorpay test key ID and secret, and a webhook secret. Keep service-role and Razorpay secrets server-side; never prefix them with `NEXT_PUBLIC_` or commit `.env.local`.

For a fresh project, apply `supabase/migrations/20231128_create_invitations.sql` and then `supabase/migrations/20261128_invitation_payments.sql` using the Supabase SQL Editor (or the Supabase CLI). For a project that already has the invitation table, apply only the latest migration. `supabase/schema.sql` is a reference schema; do not run it in addition to the baseline migration. The latest migration adds editor fields, the payments table, and public media buckets used by the upload endpoint.

Run the app and checks:

```powershell
npm run dev
npm test
npm run typecheck
npm run build
```

## Authentication

Create or invite test users in Supabase Authentication before signing in. The app currently provides a sign-in route and does not expose public sign-up. The server stores access tokens in httpOnly cookies; invitation and upload APIs derive ownership from that verified session.

## Razorpay test flow

The order endpoint fixes the purchase amount from `src/lib/pricing.ts`; the browser cannot choose the amount or mark an invitation paid. The checkout callback verifies its signature and asks Razorpay to confirm that the payment is captured. The webhook independently validates the raw request body with `RAZORPAY_WEBHOOK_SECRET` and updates the payment and invitation records.

In Razorpay Dashboard, add a webhook to `https://<preview-host>/api/payments/webhook`, set the same secret as `RAZORPAY_WEBHOOK_SECRET`, and enable `payment.captured`. Use Razorpay test mode and test credentials.

## Vercel preview deployment

1. Install and authenticate the Vercel CLI: `npm install --global vercel`, then `vercel login`.
2. From the project root, run `vercel link` and select the Vivaah project/team.
3. Add the variables from `.env.example` to the Vercel **Preview** environment. Add `RAZORPAY_WEBHOOK_SECRET` separately; it must match the Razorpay webhook configuration.
4. Run `vercel --yes` to create a preview deployment and configure the Razorpay webhook with its URL.

The Supabase service-role key is required by server-only API routes and must only be added as a private Vercel environment variable.

## Current scope

The dashboard shows authenticated invitation records and payment status. The invite editor supports photo and music uploads, a gallery, parents information, timeline events, and UPI details. Public invitation rendering and admin operations still need product-level completion; they are not part of the verified payment path yet.
