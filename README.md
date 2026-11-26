# SEO Validator

Analyze the SEO metadata of any live URL, or draft and validate titles and
descriptions before publishing. The app checks character limits, keyword
usage, heading structure, canonical links, and body word count, previews the
result in a SERP-style card, and can generate optimized metadata with Google
Gemini.

## Features

- **URL check** — fetch a public page and extract its title, meta description,
  canonical link, body word count, and heading structure.
- **Manual check** — write a title and description and get live character,
  keyword, and SERP-preview feedback.
- **Heading analysis** — H1 count, empty headings, and heading-level skips,
  with a scored summary.
- **AI suggestions** — generate a title and description with Gemini, then
  apply either suggestion to the editor with one click.
- **Dark mode** — system-aware theme toggle.

## Tech stack

- Next.js 16 (App Router) + React 18 + TypeScript
- Tailwind CSS + shadcn/ui primitives
- Cheerio for server-side HTML parsing
- Google Gemini via `@google/generative-ai`
- Vitest for unit tests
- Optional: NextAuth + Prisma + MongoDB (scaffolding only; no feature requires
  an account today)

## Requirements

- Node.js 20.9 or newer (CI uses Node 22)
- npm (the repository uses `package-lock.json`)

## Getting started

1. Clone the repository and install dependencies:

   ```bash
   npm install
   ```

2. Create your environment file:

   ```bash
   cp .env.example .env
   ```

   Set `API_Key` to a Google AI Studio key if you want AI suggestions. The
   rest of the app works without it.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Name | Required | Purpose |
|---|---|---|
| `API_Key` | Only for AI suggestions | Google AI Studio API key |
| `DATABASE_URL` | Only for auth | MongoDB connection string for the NextAuth Prisma adapter |
| `GOOGLE_CLIENT_ID` | Only for auth | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Only for auth | Google OAuth client secret |
| `NEXTAUTH_SECRET` | Only for auth | NextAuth signing secret |
| `NEXTAUTH_URL` | Only for auth | Public origin, e.g. `http://localhost:3000` |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical origin for metadata, sitemap, and robots |
| `NEXT_PUBLIC_GA_ID` | Optional | Google Analytics 4 measurement ID |

The sign-in and sign-up pages are scaffolding: no product feature checks a
session yet. Leave the auth variables unset for an anonymous setup.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint (flat config) |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |

## Project structure

```text
app/
  api/title-description-checker/  URL metadata endpoint
  manual-check/                   Pre-publish editor
  url-check/                      Live URL checker
components/
  OnePageCheck.tsx                URL form + result state
  OnePageResult.tsx               SERP preview, title/description cards, AI panel
  HeadingAnalysis.tsx             Heading report
  ui/                             shadcn/ui primitives (generated)
lib/
  helper.ts                       Pure scoring and keyword logic + tests
  generativeAi.ts                 Gemini server action
  ai-input.ts                     AI input validation
  ai-types.ts                     Shared AI result types
  rate-limit.ts                   In-memory token bucket
  fetch-page.ts                   SSRF-safe HTML fetcher
  url-guard.ts                    URL/IP validation
  metadata.ts                     Cheerio metadata extraction
```

## Testing and quality

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

All four run in CI on every push and pull request (see
`.github/workflows/ci.yml`).

## Deployment notes

- The URL checker uses `node:dns`; deploy it on the Node.js runtime, not Edge.
- The AI rate limiter is an in-memory token bucket. It is per instance and
  resets on deploy. For multi-instance deployments, use a shared store or set
  a spending quota on the Gemini key.
- The URL checker rejects private and local addresses. It is not a general
  purpose proxy.
- `API_Key` is server-only. Never expose it with a `NEXT_PUBLIC_` prefix.
- Production must set `NEXT_PUBLIC_SITE_URL` (for example
  `https://your-domain.com`); otherwise canonical URLs and the sitemap point
  at `http://localhost:3000`.

## Contributing

1. Create a branch for your change.
2. Run the four verification commands above.
3. Open a pull request with a short description and screenshots for UI changes.
