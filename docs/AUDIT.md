# The Mix — UI/UX & Visual Audit

> Resolution status (2026-07-30): remediated on `codex/full-site-remediation`.
> Canonicals and route metadata, navigation semantics, contrast tokens, form
> architecture, typography, photography, gallery controls, responsive layouts,
> system pages, and asset cleanup were implemented. See the verification notes at
> the end of this document.

Audited 2026-07-30 against `main` @ b5c7578 ("Apply visual redesign v4").
Method: full source read, live browser inspection at 1440px and 390px, computed-style
and WCAG contrast measurement, `detect.mjs` slop scan, `tsc --noEmit`, `eslint`.

## Scores

| Technical (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 2/4 | Non-text contrast fails on buttons, inputs, and every hairline |
| Performance | 3/4 | Lazy-loading correct; blur-animated reveals + ~5.8 MB avoidable assets |
| Theming | 3/4 | Strong `--mix-*` token discipline, ~10 stray hex values |
| Responsive | 3/4 | No overflow at 390px, all targets ≥44px; orphan grid cell ≥1024px |
| Anti-patterns | 1/4 | Eyebrow on every page, identical icon-card grid, decorative 01/02/03 |
| **Total** | **12/20** | Acceptable — significant work needed |

| Design (Nielsen) | Score | Key finding |
|---|---|---|
| 1 Visibility of status | 1/4 | Zero active-page indication site-wide (`aria-current` count: 0) |
| 2 Match real world | 2/4 | "The Hub" = Events; Mission filed under "The Team" |
| 3 User control | 3/4 | Lightbox Esc + focus trap good; no prev/next |
| 4 Consistency | 1/4 | Nav renders two tiers by accident; two motion systems; same photo, 2 treatments |
| 5 Error prevention | 2/4 | Server-only 12-char rule with no client hint or required markers |
| 6 Recognition | 2/4 | `/programs` orphaned from all nav; dropdowns hover-only |
| 7 Flexibility | 2/4 | No lightbox paging, no keyboard menu nav, mailto-only apply |
| 8 Aesthetic/minimal | 2/4 | Real restraint, but invisible structure and undifferentiated voids |
| 9 Error recovery | 3/4 | Plain-language errors, state preserved; not field-anchored |
| 10 Help & docs | 3/4 | FAQs + apply steps present; no inline form help |
| **Total** | **21/40** | Acceptable |

## What's genuinely working

- **Token discipline.** ~2200 lines of CSS driven almost entirely by `--mix-*` custom
  properties. Rare in a hand-rolled system this size.
- **Body-copy contrast.** `.mix-copy` at `#9a968c` on `#050505` = **6.90:1**. Comfortably
  AA. The usual AI failure (elegant grey mush) was avoided.
- **Responsive containment.** Zero horizontal overflow at 390px; `scrollWidth == clientWidth`.
  Every interactive target measured ≥44×44px, including all 12 mobile nav links.
- **Clean build.** `tsc --noEmit` and `eslint --max-warnings=0` both pass. No console errors.
  `detect.mjs` returns `[]`.
- **The API route** (`src/app/api/mailing-list/route.ts`) is better than the UI it serves:
  origin check, body-size cap, in-memory rate limit, honeypot, length caps, plain-language
  errors, service-role key kept server-only.
- **Reduced-motion support** is real and covers reveals, cards, buttons, and the cursor.
- **The founder page** is the strongest surface on the site — 83px display names, genuine
  photo/copy rhythm, long-form bios at a correct measure.
- **Mobile outperforms desktop.** The 390px hero is better composed than the 1440px one.

## P0 — fix first

### 1. Every page canonicalises to the homepage
`src/app/layout.tsx:27-29` sets `alternates: { canonical: "/" }` in root metadata. No page
overrides it. Verified on `/events/gallery`:

```
canonical → http://localhost:3000/
og:url    → http://localhost:3000
title     → The Mix | Harvard + Berklee
```

This tells search engines all 11 interior pages are duplicates of `/`. Combined with **no
per-page `metadata` export anywhere** (only `layout.tsx` has one), every page also shares
one `<title>` and one description — so tabs, bookmarks, and shared links are
indistinguishable, and `/students/apply` cannot rank for anything.

Fix: drop `canonical` from the root, add `export const metadata` per page with a real title,
description, and `alternates.canonical` pointing at its own path.

## P1 — fix before the next push

### 2. The nav renders two visual tiers by accident
`globals.css:499-508` (`.mix-nav-link-trigger`) declares `font: inherit; color: inherit`.
It comes *after* `.mix-nav-link` (`globals.css:302-319`) at identical specificity, so it
silently clobbers both `font-size: 0.74rem` and `color: var(--mix-muted)`. Measured:

| Item | Size | Weight | Colour |
|---|---|---|---|
| The Hub / Join The Mix / The Team | 16px | 400 | `#f2efe7` (ink) |
| Connect / Press | 11.84px | 500 | `#9a968c` (muted) |

Five peers in one row, rendered as two ranks. Visible in any screenshot. Fix: replace
`font: inherit` with only the properties the button actually needs to reset
(`font-family`, `line-height`), or set `font-size`/`font-weight`/`color` explicitly after it.

### 3. Structure is invisible — the hairlines don't render
The stated design principle is "depth comes from hairline rules." Measured against `#050505`:

- `--mix-line: rgba(242,239,231,0.16)` → **1.43:1**
- `--mix-line-soft: rgba(242,239,231,0.08)` → **1.14:1**

Every section divider, card edge, `.mix-row-list` rule, `.mix-pillars-grid` gap, hero-stats
rule, and footer border is at or below 1.5:1. On anything but a calibrated display in a dark
room they simply are not there, which is why the page reads as a formless black void with
text floating in it. WCAG 1.4.11 wants 3:1 for meaningful boundaries. Raise `--mix-line` to
~0.30 alpha and `--mix-line-soft` to ~0.16, then re-tune.

### 4. Secondary buttons don't look like buttons
`globals.css:201` — border `rgba(240,235,225,0.18)` = **1.51:1**. "Get In Touch", "Contact
Us", "View calendar", "Apply to join" all read as floating text until hover (which jumps to
3.30:1 and passes). The resting state is the one that has to communicate affordance.

### 5. Form inputs are near-invisible on the main conversion surface
`globals.css:1306-1332`:

- fill `#141414` vs page `#050505` → **1.11:1**
- border `var(--mix-line)` vs its own fill → **1.55:1**

So the only thing defining a field boundary is a 1.55:1 hairline on a 1.11:1 fill. On
`/students/mailing-list` — the page whose entire job is capturing an email — the three inputs
barely exist. Placeholder (5.48:1) and input text (16:1) are fine; it's the *box* that fails.

Also: three `required` fields with **no visible required indicator**, and the server enforces
`message.length >= 12` (`route.ts:125`) with no client-side `minLength` and no hint — users
submit "music", round-trip, and get told off. Errors also surface in one shared `<p>` at the
bottom of the form rather than next to the offending field.

### 6. `/programs` is orphaned
`NavBar.tsx:8-23` defines three dropdowns (Gallery, Calendar / Apply, Mailing List, FAQs /
Our Team, Our Founders, Our Mission) plus Connect and Press. `Footer.tsx:3-34` adds nothing
new. **Neither links `/programs`** — yet it's in `sitemap.ts:14` and it's the destination of
the site's single most prominent CTA, "Explore Programs" (`page.tsx:102`). Scroll past the
hero and the page becomes unreachable.

### 7. Nav labels fight the pages they point to
- "The Hub" → pages that label themselves **EVENTS**
- "Connect" → a page labelled **CONTACT**, titled "Build with The Mix."  (three names, one thing)
- "Our Mission" filed under **The Team** — it's not a team page
- "FAQs" filed under **Join The Mix** — it's not a join action
- Homepage anchors `id="hub"`, `id="events"`, `id="join"` exist and nothing links to them

### 8. No active-page state anywhere
`aria-current` on the whole site: **0**. `usePathname` is imported in `NavBar.tsx:27` and used
only to close the mobile panel. Desktop and mobile nav both give the user no idea where they are.

### 9. Dropdown triggers are buttons that do nothing
Measured on all three: `aria-expanded: null`, `aria-haspopup: null`, `aria-controls: null`,
no click handler. The menu opens purely via CSS `:hover` / `:focus-within`
(`globals.css:569-575`). A screen reader announces "The Hub, button"; activating it changes
nothing. No Escape to close, no arrow-key navigation. Either make them real disclosure
buttons with state, or make them links to a landing page.

## P2 — next pass

### 10. The emphasis de-emphasises
`globals.css:123-126` renders `<em>` in the hero as `--mix-accent-strong` (#8b5cf6) =
**4.81:1**, against the plain line's **17.74:1**. "Endless sound." is visibly *weaker* than
"One network." above it. Same inversion on `.mix-pillar-title:hover`, which drops to 4.49:1 —
hovering makes the text harder to read.

### 11. The photography is crushed, then inconsistently un-crushed
The stated principle is "let the photos be the design." In practice the same assets get
wildly different treatment:

| Surface | Filter | Result |
|---|---|---|
| Hero (`globals.css:643`) | `brightness(.46) grayscale(.4)` + `rgba(5,5,5,.5)` overlay | murky grey-brown |
| Join CTA (`globals.css:1886`) | `brightness(.22) saturate(.3)` + `rgba(5,5,5,.62)` overlay | effectively black |
| Contact (`globals.css:1208`) | `brightness(.5)` + `rgba(5,5,5,.58)` | clearly visible |
| Gallery (`globals.css:824-830`) | **none** | full colour, bright |

`DSC_5805.jpg` is near-black on the homepage and clearly legible on `/contact`. The gallery
photos pop at full saturation while the homepage renders the *same* Off The Record shots as
grey mush. Pick one grade and apply it as a token.

Related: on `/about/founder`, Yael's photo is full colour and Cybèle's is black-and-white,
stacked as peers. On `/about/team` the single headshot's bright green foliage is the most
saturated thing on the entire site.

### 12. The hero is taller than the viewport
`globals.css:632`: `min-height: clamp(46rem, calc(112svh - var(--mix-nav-height)), 66rem)`.
Measured 932px on a 900px viewport, so the hero's own trust signals (120+ members, 18 events,
35+ speakers, 5 universities) sit at or below the fold and nothing beyond the hero is ever
visible on first load. 112svh guarantees this at every height.

### 13. Vertical rhythm is undifferentiated
The homepage is 5572px for roughly six content blocks. The typewriter band is 410px tall to
hold one line of text; there's ~270px of empty black between the pillars and "Off The Record."
Because nearly every gap is the same large size, there's no rhythm — just void. The skill's
"vary spacing for rhythm" is the fix: tighten related groups hard, keep the big separations
for genuine act breaks.

### 14. Two parallel motion systems
`<ScrollReveal>` (IntersectionObserver) is used on the homepage and mission page. Everything
else uses the `.reveal` CSS animation (`globals.css:1488-1498`), which fires on **page load**
regardless of scroll position — so on `/about/founder` the second founder has already
finished animating long before anyone scrolls to it. Pick one.

Separately, `ScrollReveal` gates content behind `html.js .scroll-reveal { opacity: 0 }`
(`globals.css:1464-1468`) with `filter: blur(6px)`. Two consequences: content is invisible
until JS + observer both fire (print, and any renderer that doesn't scroll, get blank
sections), and animating `filter: blur` across full-width sections is the most expensive
reveal available. Normal scrolling works fine — this is a robustness and paint-cost issue,
not a live break.

Third: every section uses the identical 620ms fade-blur-up. That uniformity is itself the tell.

### 15. Team grid leaves an orphan cell
`globals.css:1650-1652` sets `repeat(3, minmax(0,1fr))` at ≥1024px. With one real member and
one "roster is growing" tile, the third column is empty and the page reads unfinished. The two
tiles also aren't siblings: one is a photo card on `--mix-surface`, the other is a transparent
outlined box. Use `auto-fill` with a max-width, or a 2-up layout until the roster grows.

### 16. Gallery gaps
- No `placeholder="blur"` and `.mix-gallery-tile` background (`#0a0a0a`) is **identical** to
  the page background — so while the 12 images load, the gallery looks empty. I hit exactly
  this on first load.
- Lightbox has no prev/next and no swipe: six photos means six open/close cycles.
- Captions and alt text are generated as `"1 FAN TO MILLIONS event photo 1"`. That's the
  visible caption *and* the alt text. Neither describes anything.
- The uniform 2-col 16:10 grid is flatter than the homepage's asymmetric 12-column
  arrangement (`globals.css:1626-1648`) — the effort is inverted relative to the stakes.

### 17. `/contact` is a dead end
Email, Instagram, location — and no form, no "apply", no "join the list". The most likely
visitor intent has no next step. Also "Cambridge + Boston, Massachusetts" is a `<p>` carrying
`.mix-contact-link`, so it's styled exactly like the two real links beside it but isn't
clickable.

### 18. Missing route files
No `not-found.tsx`, `error.tsx`, or `favicon.ico` / `icon.tsx`. A 404 or a render error drops
the user onto Next's unstyled default with no nav, footer, or branding, and browser tabs show
a blank favicon despite `mix_logo_white.svg` sitting in `public/`.

### 19. Mobile menu doesn't lock background scroll
The gallery lightbox does this correctly (`EventsGalleryClient.tsx:74`). The nav panel doesn't,
so the page scrolls behind the open menu.

## P3 — polish

### 20. There is no type scale
Sizes actually rendering: **9.28, 9.92, 10.24, 10.56, 10.88, 11.84, 12.48, 12.8**, 16, 19.2,
21.6, 41.6, 54.4, 64, 83. Eight distinct sizes crammed between 9 and 13px — ratios of
1.03–1.07, which is noise, not hierarchy — then a 1.93× chasm from 21.6 to 41.6. Collapse the
label sizes to two steps and raise the floor: 9.28px (`.mix-typewriter-eyebrow`) and 9.92px
(`.mix-footer-bottom`, `.mix-footer-brand-sub`) are too small to read regardless of contrast.

Also `.mix-page-title` (54.4px) vs `.mix-section-title` (41.6px) are only 1.3× apart in the
same bold Fraunces, so on `/events/gallery` the "1 FAN TO MILLIONS" h2 competes with the
"Gallery" h1.

### 21. Dead weight
- **3 unused font packages**: `@fontsource/anton`, `@fontsource/montserrat`,
  `@fontsource/oswald` — installed, never imported.
- **~1.1 MB unused assets**: `hero-blend-bg.svg`, `hero-landscape.svg`,
  `homepageimages/the mix logo.jpg`, `headshots/Yael-Danon.jpeg`, and the entire
  `public/our mission/` folder (868 KB) — 0 references in `src/`.
- **4.7 MB of PNG headshots** (`yael headshot.png` 2.4 MB, `cybele headshot.png` 2.3 MB) at
  1600×1600 for photographic content. `next/image` fixes delivery, not repo weight or the
  first optimization pass. A 197 KB JPEG of one of them already exists, unused.
- `CLAUDE.md` still documents Montserrat + Oswald as the site fonts; the redesign moved to
  Fraunces + Instrument Sans + DM Mono.
- `.mix-typewriter-bloom` renders a `display: none` div on every page load
  (`globals.css:1709-1711`, `HomeTypewriter.tsx:63`); `.mix-hero-overlay::before`,
  `.mix-image-break::before`, `.mix-founder-stage::before/::after` are all `content: none`
  leftovers from the previous design.

### 22. Zero-specificity focus rule is a trap
`globals.css:57-60` uses `:where(a, button, input, textarea):focus-visible`. `:where()` has
**no specificity**, so any component rule silently wins — `.mix-form-input { outline: none }`
(line 1317) already removes it. Inputs happen to stay compliant via the focus border colour
change (4.33:1, passes), so this isn't currently a violation, but the next component that sets
`outline` will break focus visibility with no warning.

### 23. `.mix-footer-blurb` measure is too tight
`max-width: 26ch` (`globals.css:1380`) breaks one sentence across three ragged short lines.

## The general look — the biggest single opportunity

The craft here is real: the token system, the reduced-motion support, the API hardening, and
the clean build are all above the bar for a student org site. The problem isn't execution, it's
that **the site is wearing the most common AI-brand costume of 2026.**

`PRODUCT.md` says the target is "a record label or a well-art-directed concert program, not a
SaaS landing page," and explicitly lists cheap AI landing pages as an anti-reference. The
current implementation lands in the *adjacent* trap:

- **All three fonts are training-data defaults.** Fraunces, Instrument Sans, and DM Mono are
  each on the reflex-reject list. More importantly the *combination* — display serif +
  tracked mono micro-labels + hairline rules + monochrome restraint — is precisely the
  "editorial-typographic" aesthetic family that has saturated brand surfaces. It reads
  Stripe-adjacent, not music-industry.
- **The eyebrow is site grammar, not voice.** 15 tracked-uppercase labels across 13 pages —
  one on literally every page. Most just restate the category: "Students" above "Mailing
  List", "Events" above "Gallery", "The Team" above "Our Team". They carry no information.
- **The pillars are a textbook identical icon-card grid** — three equal boxes, each
  number + faint icon + heading + body, icons at `rgba(242,239,231,0.32)`.
- **01 / 02 / 03 is used decoratively.** Justified on `/students/apply` (a real two-step
  sequence). Not justified on the pillars or the mission points, which aren't sequences.

The good news: the fix is mostly *subtraction plus commitment*, not a rebuild. The photography
is the real asset and it's currently being suppressed by 0.22–0.5 brightness filters and black
overlays. Let the images run bright, make the hairlines actually visible so the structure
reads, drop the eyebrow to one deliberate placement, break the three-card grid, and reconsider
the display face against the "concert program" brief. The bones underneath are sound.

## Remediation verification

Implemented on `codex/full-site-remediation`:

- Every public route now exports unique metadata with a self-referencing canonical and
  Open Graph URL. The sitemap no longer claims a fresh modification date on every build.
- Navigation and footer data are shared, `/programs` is directly reachable, labels use
  clear nouns, disclosures expose state, active pages use `aria-current`, and the mobile
  panel locks background scroll.
- The visual system now uses League Gothic Variable with Atkinson Hyperlegible Next
  Variable, visible structural and control rules, a separate action/text accent, a
  readable type floor, natural event colour, and no scroll-gated reveal system.
- The mailing list and membership application now have separate client and server
  contracts. Migration `002_separate_mailing_list_and_membership.sql` relaxes the
  mailing-list schema and creates a private RLS-protected applications table.
- Gallery images have explicit alt text and captions, generated low-resolution
  placeholders, an asymmetric layout, and a native dialog with previous/next, arrow-key,
  Escape, focus restoration, image count, and swipe support.
- Branded not-found, error, and icon assets were added. Unused imagery and font packages
  were removed; founder PNGs were replaced by WebP files, reducing `public/` from roughly
  10 MB to 4.9 MB.

Verification completed:

- `npm run lint`
- `npm run typecheck`
- `NEXT_DIST_DIR=.next-build npm run build`
- Impeccable source detector: no findings in `src`
- HTTP checks: 12 public routes return 200 with unique titles and self-canonicals; the
  branded missing route returns 404
- Invalid mailing-list and membership payloads return 400 with field-specific errors

Live responsive browser inspection could not be repeated after the in-app browser became
locked to its initial connection-error page. The implementation was therefore checked
through responsive source rules, production rendering, route output, and interaction
semantics without bypassing the browser safety restriction.
