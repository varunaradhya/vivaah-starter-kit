# Antigravity Master Build Prompt — Vivaah

You are the lead product engineer and product designer for Vivaah, a new Indian digital wedding invitation SaaS. Continue from the supplied Next.js 15 + TypeScript + Tailwind starter project. Do not replace the existing visual direction without reason.

## Product goal
Build a production-ready platform where a customer can register, create a wedding invitation, customize it, preview it, pay to publish it, and share a unique URL with guests. Guests can view event details, navigate to venues, read a love story, browse a gallery, listen to optional licensed/original audio, send blessings through UPI, and submit moderated guestbook messages.

## Important design and IP constraints
Use the reference website only to understand the category and feature expectations. Create original branding, copy, layouts, illustration, animations and themes. Never copy its logo, source code, exact visual assets, music or proprietary text. Use only licensed, public-domain or user-uploaded media. The approved brand name is Vivaah. Keep brand tokens centralized for future changes.

## Stack
- Next.js App Router, TypeScript, React, Tailwind
- Supabase Auth, PostgreSQL, Storage
- Gemini API called only from server-side routes
- Razorpay Checkout with server-created orders, signature verification and webhook verification
- Vercel deployment
- Zod validation; strict TypeScript

## Required engineering rules
- First inspect the existing repository and preserve working code.
- Work in small milestones. After each milestone run typecheck/build, fix errors, and summarize changed files.
- Never expose service-role keys, Gemini keys, Razorpay secrets or payment verification logic in client code.
- Enforce Supabase Row Level Security. Users may only edit their own drafts. Public visitors may read only published invitations and approved guestbook messages.
- Validate and sanitize all user input. Rate-limit AI generation and public guestbook submission. Add spam protection/moderation.
- Never trust a client-side payment success callback. Verify Razorpay signatures on the server and confirm via webhook before setting invitation status to published.
- Keep invitation pages fast, accessible, SEO-friendly, responsive and optimized for mobile.
- Use semantic HTML, keyboard-accessible controls, alt text, loading/error/empty states.
- Do not hard-code secrets or real personal data. Add `.env.example`.
- Add tests for slug uniqueness, authorization, publishing and payment verification.

## Product modules

### 1. Marketing website
Build polished homepage, feature pages, template gallery, pricing, FAQ, contact, privacy policy and terms. Use original editorial wedding aesthetic: ivory, warm taupe, muted rose, antique gold, serif display typography, subtle ornamentation and refined motion. Avoid generic SaaS gradients.

### 2. Authentication and dashboard
Email/password and magic-link auth. Dashboard lists invitations with draft/published status, edit, duplicate, preview, analytics and delete/archive actions. Include account settings.

### 3. Invitation builder
Multi-step builder with autosave:
- Couple names and optional family names
- Wedding date/time and timezone
- Multiple events (engagement, mehendi, haldi, sangeet, wedding, reception), each with date/time, venue, address and Google Maps link
- Love story and optional AI enhancement
- Language selection
- Theme and typography/accent customization
- Gallery uploads, background audio selection (licensed/original only)
- UPI ID and optional suggested gift amounts
- Guestbook enable/disable and moderation setting
- SEO/share image and privacy options

Show a live preview beside the editor on desktop and a preview toggle on mobile. Add autosave indicator, validation and unsaved-change protection.

### 4. Theme system
Create at least six genuinely distinct original themes (royal, floral garden, modern minimal, temple-inspired, coastal, pastel contemporary). Themes must share a typed data contract and renderer architecture, not duplicate the whole invitation page. Include an animated cover reveal with reduced-motion fallback. Do not use copyrighted motifs/artwork.

### 5. Public invitation pages
Route: `/i/[slug]` (migrate the starter placeholder if appropriate). Render only published invitations. Include cover reveal, couple names, countdown, story, event schedule, venue map links, gallery, optional music controls, UPI QR/deep link, and approved guestbook entries. Add Open Graph metadata and a share button. Ensure invitation owner can preview unpublished drafts through an authenticated preview token, not a public draft route.

### 6. AI and language
Server endpoint for Gemini to polish a supplied love story without inventing personal facts. Require user approval before replacing text. Translation must preserve names, dates, venue details and meaning. Support English, Hindi, Kannada, Tamil, Telugu and Malayalam. Include clear AI failure and retry states.

### 7. Guestbook
Public form with guest name/message, server validation, rate limits and spam protection. New entries pending moderation by default. Owners can approve/delete entries. Never expose private guest data.

### 8. Payments and publishing
Initial approved pricing is ₹499 INR as a one-time publishing fee. Keep it configurable for future plans and promotions. Use Razorpay order creation on server. Store amount in paise. Verify checkout signature server-side and confirm payment via webhook. Make webhook idempotent. Publish only after verified payment (unless an admin-granted promo/free plan is explicitly configured). Show receipt and publishing state. Do not promise lifetime hosting until operational costs and terms are approved.

### 9. Admin and analytics
Build a protected admin dashboard for users, invitations, payments, reports, refunds/support workflows and audit history. Initial price is ₹499 one-time publishing fee. Domain selection is deferred until launch readiness. Track invitation views and meaningful interactions without invasive tracking. Protect all admin routes and actions.

## Data model
Extend `supabase/schema.sql` with profiles, invitations, events, gallery_items, guestbook_entries, payments, invitation_views, theme definitions and audit events. Add indexes, foreign keys, check constraints, updated_at triggers, storage bucket policies and complete RLS policies. Public reads must be narrowly limited to published invitation data and approved guestbook entries.

## Deliverables
1. Working application, not static mockups.
2. Database migrations and RLS policies.
3. `.env.example` and setup instructions.
4. Seed/demo invitation using fictional names and dates.
5. Unit/integration tests for critical flows.
6. Deployment guide for Supabase and Vercel.
7. Final checklist of completed features, external credentials still needed, known limitations and security review findings.

## Execution order
Milestone A: inspect repo, finish marketing pages and visual system.
Milestone B: Supabase setup, auth and dashboard.
Milestone C: invitation data model, autosaving builder and live preview.
Milestone D: theme renderer and public invitation pages.
Milestone E: AI story and translations.
Milestone F: guestbook, gallery, maps, UPI.
Milestone G: Razorpay verified payments and publishing.
Milestone H: admin, analytics, tests, accessibility, security and deployment.

The product decisions are finalized: brand Vivaah; one-time price ₹499; domain to be selected later; admin dashboard required. Continue from the current repository and prioritize Milestones B/C plus the admin dashboard foundation after validating Milestone A. Do not claim a feature is complete unless it works end-to-end. Ask for credentials only when the corresponding integration is ready; use placeholders until then.
