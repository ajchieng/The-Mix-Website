# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing/membership site for **The Mix**, a student music-networking & business organization (Harvard + Berklee, with members from Babson, Northeastern, Emerson). Next.js App Router + React 19 + TypeScript + Tailwind CSS v4, with Supabase-backed mailing-list and membership-application endpoints.

## Commands

```bash
npm run dev        # next dev — http://localhost:3000
npm run build      # next build
npm start          # serve the production build
npm run lint       # next lint (eslint-config-next)
npm run typecheck  # tsc --noEmit (strict mode)
```

There is no dedicated test runner. Treat `npm run lint`, `npm run typecheck`, and
`NEXT_DIST_DIR=.next-build npm run build` as the checks to run before considering
a change done. For UI changes, verify the affected routes at mobile and desktop
breakpoints.

## Environment

The form APIs need `.env.local` (copy from `.env.example`):

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` — server-only secret. Never prefix with `NEXT_PUBLIC_` or import it into a Client Component.

The rest of the site renders without these. `/api/mailing-list` and
`/api/membership-application` require the service-role client.

## Architecture

**Routing** — App Router under `src/app`. Each route is a folder with `page.tsx`; `layout.tsx` is the single root layout that wraps every page in `<NavBar /> / <main> / <Footer />`. Path alias `@/*` → `src/*`.

**Styling is a bespoke CSS design system, not utility-first Tailwind.** Nearly all
visual styling lives in `src/app/globals.css` as `mix-*` component classes driven
by `--mix-*` CSS custom properties. Tailwind utilities handle container sizing and
small spacing adjustments. Extend the existing system instead of adding a
parallel one. Meaningful boundaries use `--mix-line`; form and control boundaries
use the higher-contrast `--mix-line-control`.

**Fonts** are imported from `@fontsource-variable` in `layout.tsx`: League Gothic
Variable for the label/venue display voice and Atkinson Hyperlegible Next Variable
for body and interface text.

**Motion** is deliberately sparse. The homepage hero has one short CSS entrance;
below-fold content is visible by default. Do not add scroll-gated reveal wrappers.
All motion must continue to honor `prefers-reduced-motion`.

**Editable shared content** lives in `src/lib/site.ts` (navigation, footer,
pillars, partner benefits, upcoming events). Page-specific copy stays with its
route. Metadata is created with `buildPageMetadata` from `src/lib/metadata.ts`;
every public page needs a unique title, description, canonical, and social URL.

**Supabase forms**:
- `src/lib/supabase/server.ts` exports `createSupabaseAdminClient()`, a service-role client constructed per-request — **server-only**.
- `src/app/api/mailing-list/route.ts` (POST) validates the payload server-side and `upsert`s into `mailing_list_submissions` with `onConflict: "email"` (re-submitting the same email updates the row).
- `src/app/api/membership-application/route.ts` (POST) validates and inserts private applications into `membership_applications`.
- `MailingListForm.tsx` and `MembershipApplicationForm.tsx` provide matching client constraints, inline errors, summaries, and submission states.
- Schema lives in `supabase/migrations/*.sql` and must be applied **manually** in the Supabase SQL editor (no migration runner is wired up). The table has RLS enabled with no policies — access is intended to flow only through the service-role client, which bypasses RLS.

**`distDir` quirk** — `next.config.ts` sets `distDir` from `NEXT_DIST_DIR` (default `.next`). Both `.next/` and `.next-build/` exist and are gitignored; `tsconfig.json` includes types from both. Set `NEXT_DIST_DIR` when you need an alternate build output.
