# FluentForward

Marketing site for FluentForward Limited: AI agents for UK services firms.

## Stack

- Next.js 14 (App Router), React 18, TypeScript
- Tailwind CSS v4, configured CSS-first via `@theme` in `src/styles/tailwind.css`
- Fonts loaded with `next/font/google`: Inter Tight (display and body), IBM Plex Mono (labels)
- Copy in `src/content`; Agent Planner uses Postgres (Neon) and Loops for nurture email
- Optional analytics/marketing vendors load only after cookie consent (see `src/lib/vendors`)

## Getting started

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000. Local development does not require vendor IDs.

### Production vendor IDs (Vercel)

Set these on the **Production** environment only (not Preview or Development). Scripts stay unloaded when an ID is empty or unset.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | Google Analytics 4 (`G-…`) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel (optional) |
| `NEXT_PUBLIC_LINKEDIN_PARTNER_ID` | LinkedIn Insight Tag (optional) |

Redeploy after changing public env vars so the client build picks them up.

### Agent Planner (`/agent-planner`)

Full-plan and nurture email run through Loops when `LOOPS_API_KEY` is set. Copy `.env.example` for local reference.

| Variable | Purpose |
| --- | --- |
| `LOOPS_API_KEY` | Loops API key (server only) |
| `LOOPS_PLAN_TRANSACTIONAL_ID` | Transactional email with scoping CTA (`scopingUrl` + `downloadUrl`) |
| `LOOPS_PLAN_ONLY_TRANSACTIONAL_ID` | Plan-only transactional (`cmwhjolly0joz0j00um9nuu6z`); `downloadUrl` only, no scoping button |
| `LOOPS_STAFF_TRANSACTIONAL_ID` | Internal notify when a plan is claimed (optional) |
| `PLANNER_NOTIFY_EMAIL` | Inbox for staff transactional |
| `PLANNER_PDF_SIGNING_SECRET` | HMAC secret for signed PDF download links |
| `PLANNER_ADMIN_TOKEN` | Password for `/internal/planner` |
| `DATABASE_URL` | Postgres (Neon) for planner sessions |

## Structure

```
src/
  app/         routes, sitemap/robots/OG image
  components/
    layout/    Header, Footer, SiteChrome
    home/      homepage sections
    sections/  page sections (legal, blueprints, …)
    ui/        Button, Container, Section, Heading, Reveal
  content/     copy and configuration as typed TS exports
  lib/         Cal.com embed, planner, vendors, marketing attribution
  styles/      Tailwind theme and base layer
```

### Editing copy

Page text lives in `src/content`. Components take content as props so wording changes rarely need layout edits.

### Design system

Tokens are defined in [src/styles/tailwind.css](src/styles/tailwind.css). The palette is paper and ink with slate and mist text. Orange accent is used sparingly.

Scroll reveals use the `Reveal` component with `prefers-reduced-motion` respected.

## Public routes (sitemap)

| Path | Purpose |
| --- | --- |
| `/` | Homepage (10-Day Agent Build, Agent Care) |
| `/contact` | Scoping call booking (Cal.com) |
| `/strategy-blueprints` | Resources / interaction insights |
| `/privacy`, `/terms`, `/cookies` | Legal |
| `/agent-planner` | Agent Planner tool (noindex) |

Retired Profit Engine, webinar, Score and hub pages redirect via [next.config.mjs](next.config.mjs) (for example `/profit-engine` → `/`, `/how-it-works` → `/#how`, `/ways-we-work` → `/contact`).

## Booking

The primary CTA is a Cal.com (EU) booking. Configuration lives in [src/content/cal.ts](src/content/cal.ts). `CalBookingInit` in the root layout powers popup triggers; `/contact` embeds the inline calendar.

## Deployment

Standard Next.js build on Vercel:

```bash
npm run build
npm test
```