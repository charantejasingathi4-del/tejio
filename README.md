# TEJIO AI

**Learn smarter. Build skills. Become future-ready.**

TEJIO AI is an AI-powered learning and career platform for curious learners and ambitious builders. It brings guided learning, bilingual AI tutoring, practice and career development into one welcoming space.

## Product foundation

- Next.js 15 App Router, React 19 and TypeScript
- Responsive, mobile-friendly landing and student dashboard
- Supabase authentication with email confirmation callback and session refresh
- Protected student dashboard and sign-out flow
- English and Telugu AI tutor interface
- Vercel AI Gateway-backed tutor API (server-side credentials only)
- Supabase SQL schema for profiles, learning paths, enrollments, progress, assessments and tutor conversations
- Row-level security policies for learner-owned data

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase publishable/anon key |
| `AI_GATEWAY_API_KEY` | For AI tutor | Vercel AI Gateway API key |
| `AI_GATEWAY_MODEL` | For AI tutor | Current model ID from the Vercel AI Gateway catalog |

Never commit secrets. Keep the AI Gateway key server-side; do not use a `NEXT_PUBLIC_` prefix.

## Supabase setup

1. Create or select your Supabase project.
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. Add the Supabase URL and anon/publishable key to Vercel project environment variables for Development, Preview and Production as appropriate.
4. In Supabase Authentication settings, allow your app's production and preview callback URLs. The email confirmation callback is `/auth/callback`.
5. Configure SMTP/email delivery in Supabase before testing production sign-up emails.

The schema enables RLS and only allows authenticated learners to access their own profile, enrollments, progress, assessment attempts and tutor conversations. Published learning paths and assessments are readable to authenticated users.

## AI tutor setup

1. Create an AI Gateway API key in Vercel AI Gateway.
2. Set `AI_GATEWAY_API_KEY` in Vercel.
3. Set `AI_GATEWAY_MODEL` to a currently available model ID (provider/model format) from the AI Gateway model catalog.
4. Redeploy and sign in to test the tutor.

The tutor endpoint requires a valid Supabase session, validates chat input and does not expose provider credentials to the browser.

## Deployment

The repository is connected to the Vercel project **tejio-ai**. Pull requests and pushes to connected branches can produce preview deployments. Verify environment variables and build logs in Vercel before promoting a release.

## Product roadmap

- [x] Responsive product landing page
- [x] Supabase sign-up/sign-in integration (requires project configuration)
- [x] Email confirmation callback and session refresh
- [x] Protected student dashboard shell
- [x] Bilingual AI tutor interface and authenticated API route
- [x] Initial learner data schema with RLS
- [ ] Persisted learning path enrollment and lesson progress UI
- [ ] Assessments, scoring and progress analytics
- [ ] Career guidance, portfolio and project workspace
- [ ] Admin/mentor tools and notifications
- [ ] Voice/image tutoring and research with sourced web results

## Product principles

Privacy by design, accessible learning, transparent AI assistance, Telugu + English support, low-bandwidth usability and modular architecture.
