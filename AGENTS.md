# Repository Guidelines

## Project Structure & Module Organization

This is a Next.js App Router site for The Mix. Route entry points live under `src/app/`, including static pages, nested routes such as `src/app/events/gallery/page.tsx`, and the Supabase-backed mailing list API at `src/app/api/mailing-list/route.ts`. Shared UI belongs in `src/components/`, shared content/configuration in `src/lib/`, and server-only Supabase helpers in `src/lib/supabase/`. Static assets are served from `public/`, with event photos, logos, headshots, and hero artwork grouped by folder. Database setup lives in `supabase/migrations/`.

## Build, Test, and Development Commands

- `npm install`: install dependencies from `package-lock.json`.
- `npm run dev`: start the local Next.js development server at `http://localhost:3000`.
- `npm run build`: create a production build and catch framework-level errors.
- `npm run start`: run the built production app.
- `npm run lint`: run Next.js ESLint checks.
- `npm run typecheck`: run TypeScript with `tsc --noEmit`.

## Coding Style & Naming Conventions

Use TypeScript and React function components. Components should use `PascalCase` filenames, for example `NavBar.tsx`; route folders and pages should follow Next.js App Router conventions. Prefer the `@/*` import alias for source imports. Keep styling in Tailwind utility classes or established global classes in `src/app/globals.css`. Use two-space indentation, double quotes, and `const` by default, matching existing files.

## Testing Guidelines

There is no dedicated test framework configured yet. Before submitting changes, run `npm run lint`, `npm run typecheck`, and `npm run build`. For UI changes, manually verify the affected routes in `npm run dev`, including mobile navigation and image-heavy pages. If tests are added later, place them near the relevant feature or in a clearly named test directory, and document the new command here.

## Commit & Pull Request Guidelines

Recent history uses short, descriptive commit subjects such as `v5` and `first stable version of the website...`. Prefer concise subjects that identify the changed area, for example `Update events gallery layout`. Pull requests should describe the user-facing change, list verification commands run, link any relevant issue, and include screenshots for visual changes. Mention any required environment or Supabase migration updates.

## Security & Configuration Tips

Copy `.env.example` to `.env.local` when configuring Supabase. Keep `SUPABASE_SERVICE_ROLE_KEY` server-side only; do not expose it with a `NEXT_PUBLIC_` prefix or use it in client components.
