# That AI Real Estate Guy

Marketing + content/membership website for the **"That AI Real Estate Guy"** personal brand (Romeo Santos III). Teaches real estate agents how to use AI tools; gates premium content behind membership tiers.

## Quick Start

```bash
npm run dev      # starts Next.js with Turbopack on http://localhost:3000
npm run build    # production build
npm run start    # serve production build
```

## Routes

| Route | Page | Notes |
|---|---|---|
| `/` | Home / Email Gate | Soft email capture; sets free-tier session on submit |
| `/subscribe` | Subscribe | Single-column signup; Inner Circle mailto CTA |
| `/blog` | Blog / News | Filterable article listing (nav "News" links here too) |
| `/blog/[slug]` | Blog Post Detail | Placeholder body; swap in CMS content |
| `/videos` | Video Library | Category filter pills, tier badges, gradient thumbnails |
| `/videos/[slug]` | Video Detail | YouTube embed, Up Next sidebar, creator bio |
| `/tools` | AI Tools Directory | Category filter, star ratings, editorial badges |
| `/prompts` | Prompt Library | Search + category + model filter + free-only toggle; Copy button; TierGate on paid prompts |
| `/support` | Support | Mailto link |
| `/privacy` | Privacy Policy | Placeholder |
| `/terms` | Terms of Service | Placeholder |
| `/preferences` | Manage Preferences | Placeholder |
| `/unsubscribe` | Unsubscribe | Placeholder |

## Key Decisions

- **"News" nav link** points to `/blog` — no separate news route needed for now.
- **Auth is client-only.** `useMembership()` hook stores `{ isLoggedIn, tier, email }` in `localStorage`. Look for `// TODO: server-side gating` in `components/EmailCapture.tsx` to see where a real API call would go.
- **Membership tiers:** `free | subscriber | inner-circle`. `TierGate` component blurs gated content and shows an upgrade CTA when the user's tier is too low.
- **Tailwind v4** (CSS-based config via `@theme` in `globals.css`; no `tailwind.config.ts`).
- **YouTube IDs in seed data** are placeholder public videos. See `// TODO: replace with real content` in `data/videos.ts`.

## Structure

```
app/                  # Next.js App Router pages
components/           # Shared UI: Nav, Footer, Logo, Pill, Badge, TierGate, EmailCapture
data/                 # Seed data (TypeScript arrays) — easy to move to a CMS
  videos.ts
  blogPosts.ts
  tools.ts
  prompts.ts
hooks/
  useMembership.ts    # localStorage-backed membership state
types/
  index.ts            # Shared TypeScript types (Video, BlogPost, Tool, Prompt, Tier)
```

## Plugging In Real Content

1. **CMS** — Replace the arrays in `data/*.ts` with API calls to Contentful, Sanity, or similar. Types are already defined in `types/index.ts`.
2. **Real auth/gating** — In `components/EmailCapture.tsx`, replace the `login(email, 'free')` call with a POST to your auth endpoint. In `hooks/useMembership.ts`, swap `localStorage` for a session cookie or JWT.
3. **YouTube IDs** — Update `youtubeId` per entry in `data/videos.ts` with your real video IDs.
4. **Blog content** — Add a `content` field to `BlogPost` type and render it in `app/blog/[slug]/page.tsx` (currently a placeholder).
5. **Email provider** — Wire up `/preferences` and `/unsubscribe` to your ESP (ConvertKit, Beehiiv, etc.).
6. **Legal copy** — Replace placeholder text in `/privacy` and `/terms`.

## Deploy to Vercel

```bash
vercel deploy
```

No environment variables required for the base build. Add them as needed when wiring up a CMS, auth provider, or email service.
