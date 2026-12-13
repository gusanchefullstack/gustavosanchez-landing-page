# CLAUDE.md

@AGENTS.md

## Commands

```bash
npm run dev     # Next.js dev server (http://localhost:3000)
npm run build   # production build (all pages prerendered)
npm run start   # serve the production build
npm run lint    # ESLint
```

Production is **gustavosanchez.dev** on Vercel, built from `main` (`vercel.json` pins the Next.js framework preset). Every pushed branch gets a Vercel preview. Never push or merge to `main` without the owner's explicit go-ahead.

## Architecture

Next.js 16 App Router + React 19 + Tailwind CSS 4, with `cacheComponents` on. Ported from the Figma Make file `1tYVrxz8gK6fFmY9jYMAUF`.

- `lib/content.ts` — single source of truth for all copy and data (projects, stack, experience, résumé, contact).
- `lib/devto.ts` — **Writing comes from DEV** (dev.to/gusanchedev): posts and their markdown are fetched from the DEV API, cached with `'use cache'` and refreshed hourly. Never hand-write post text here; edit the post on DEV. `postProjects` in `content.ts` links a DEV article id to a project.
- `components/` — UI (`ui.tsx` holds the shared style constants: `panel`, `cornerRadius`, `buttonClass`, …); `article-body.tsx` renders DEV markdown.
- `app/` — routes: `/`, `/artifacts`, `/artifacts/[slug]`, `/stack`, `/writing`, `/writing/[slug]`, `/contact`, `/curriculum`, plus `robots.ts`, `sitemap.ts`, `llms.txt`, `llms-full.txt` (generated from content).
- Theme: dark by default; an inline script in `app/layout.tsx` sets `data-theme` before first paint. Colour tokens live in `app/globals.css`.
- Contact form posts to Formspree (`site.contactEndpoint`). Tests must mock `formspree.io` — never send real messages.
- No public email on the site, and there is no `/design-system` page (the Figma design system was only a reference).
