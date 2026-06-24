# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing/membership site for **The Mix**, a student music-networking & business organization (Harvard + Berklee, with members from Babson, Northeastern, Emerson). Next.js App Router + React 19 + TypeScript + Tailwind CSS v4, with a single Supabase-backed mailing-list endpoint.

## Commands

```bash
npm run dev        # next dev — http://localhost:3000
npm run build      # next build
npm start          # serve the production build
npm run lint       # next lint (eslint-config-next)
npm run typecheck  # tsc --noEmit (strict mode)
```

There is no test suite. Treat `npm run lint` and `npm run typecheck` as the checks to run before considering a change done.

## Environment

The mailing-list API needs `.env.local` (copy from `.env.example`):

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` — server-only secret. Never prefix with `NEXT_PUBLIC_` or import it into a Client Component.

The rest of the site renders fine without these; only `/api/mailing-list` and the mailing-list form require them.

## Architecture

**Routing** — App Router under `src/app`. Each route is a folder with `page.tsx`; `layout.tsx` is the single root layout that wraps every page in `<NavBar /> / <main> / <Footer />`. Path alias `@/*` → `src/*`.

**Styling is a bespoke CSS design system, not utility-first Tailwind.** Nearly all visual styling lives in `src/app/globals.css` (~1700 lines) as `mix-*` component classes (`mix-surface`, `mix-nav`, `mix-button-primary`, `mix-form-input`, …) driven by `--mix-*` CSS custom properties (color tokens, fonts, nav height) defined on `:root`. Tailwind utilities are used only for layout/spacing on top of those classes. When styling, extend the existing `mix-*` classes and `--mix-*` tokens rather than introducing a parallel Tailwind-only or inline-style approach. Tailwind v4 is configured purely via `@import "tailwindcss"` in `globals.css` + `@tailwindcss/postcss` — there is no `tailwind.config.js`.

**Fonts** are imported as `@fontsource/*` CSS in `layout.tsx` (Montserrat, Oswald) and referenced through the `--mix-font-*` variables — not via `next/font`.

**Scroll animations** — `ScrollReveal` (`src/components/ScrollReveal.tsx`) is a Client Component wrapper using `IntersectionObserver`; its `variant` prop maps to `reveal-*` CSS classes in `globals.css`, and it honors `prefers-reduced-motion`. Wrap content in `<ScrollReveal>` to animate it in; the actual transitions are CSS.

**Editable content** lives in `src/lib/site.ts` (navigation, pillars, partner benefits, upcoming events). Prefer editing data there over hardcoding copy in pages. Note the `NavBar` defines its own link arrays internally rather than reading from `site.ts`.

**Supabase / mailing list** is the only backend feature:
- `src/lib/supabase/server.ts` exports `createSupabaseAdminClient()`, a service-role client constructed per-request — **server-only**.
- `src/app/api/mailing-list/route.ts` (POST) validates the payload server-side and `upsert`s into `mailing_list_submissions` with `onConflict: "email"` (re-submitting the same email updates the row).
- `src/components/MailingListForm.tsx` is the Client Component that POSTs JSON to that route.
- Schema lives in `supabase/migrations/*.sql` and must be applied **manually** in the Supabase SQL editor (no migration runner is wired up). The table has RLS enabled with no policies — access is intended to flow only through the service-role client, which bypasses RLS.

**`distDir` quirk** — `next.config.ts` sets `distDir` from `NEXT_DIST_DIR` (default `.next`). Both `.next/` and `.next-build/` exist and are gitignored; `tsconfig.json` includes types from both. Set `NEXT_DIST_DIR` when you need an alternate build output.
