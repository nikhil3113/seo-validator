# AGENTS.md

Guidance for AI agents and new contributors working in this repository.

## Commands

| Purpose | Command |
|---|---|
| Install | `npm install` |
| Dev server | `npm run dev` |
| Production build | `npm run build` |
| Typecheck | `npm run typecheck` |
| Lint | `npm run lint` |
| Unit tests | `npm test` |
| Watch tests | `npm run test:watch` |

Run `npm run typecheck && npm run lint && npm test && npm run build` before
considering a change complete.

## Architecture

- Next.js App Router. Pages are Server Components by default. Add
  `"use client"` only when a component needs state, effects, or browser APIs.
- `lib/helper.ts` is pure TypeScript with no React or Next imports. Scoring,
  keyword counting, and heading analysis live there and are unit-tested in
  `lib/helper.test.ts`.
- `lib/generativeAi.ts` is a Server Action (`"use server"`). It returns an
  `AiResult` object; it does not throw for expected failures because Next.js
  redacts thrown Server Action messages in production.
- `app/api/title-description-checker/route.ts` is a Node-runtime route. All
  user-supplied URLs must go through `fetchPageHtml` in `lib/fetch-page.ts`.
- `components/ui/**` contains generated shadcn/ui primitives. Do not hand-edit
  them; regenerate with the shadcn CLI if a primitive needs to change.

## Conventions

- TypeScript strict mode. Avoid `any`; if a third-party boundary forces it,
  scope it narrowly and add a comment.
- Use the `@/` import alias for repository-root imports.
- Style with Tailwind utilities and the design tokens defined in
  `app/globals.css` / `tailwind.config.ts`. Do not introduce raw hex colors.
- Keep user-facing errors actionable and render them in the UI. Do not rely on
  `console.error` alone.
- Tests are colocated: `lib/foo.ts` + `lib/foo.test.ts`.
- Server-only secrets stay unprefixed (`API_Key`). Values the browser needs
  must be `NEXT_PUBLIC_*` and safe to expose.
- Exception: `app/opengraph-image.tsx` may use literal color values because
  `ImageResponse` renders outside Tailwind's context.

## Guardrails

- Never fetch a URL supplied by a user without the guards in
  `lib/url-guard.ts` and `lib/fetch-page.ts` (scheme, credentials, DNS/IP
  checks, redirect revalidation, timeout, size cap).
- Never interpolate user input into a `RegExp`. Use
  `countKeywordOccurrences` / `getKeywordUsage` from `lib/helper.ts`.
- Keep the AI prompt's 120–160 character description target in sync with
  `SEO_LIMITS.description` in `lib/helper.ts`.
- Do not add server-side dependencies for problems that `fetch`, `node:dns`,
  or the existing libraries already solve.

## Environment

See `.env.example`. The app runs without any environment variables except
that AI suggestions require `API_Key`.
