# Apneista — Freediving & Yoga School, Amed

Next.js 16 rebuild of apneista.com: a cinematic one-page home plus `/courses`, `/training`, `/trips`, `/events` and `/faqs`.

## Commands

```bash
npm run dev                     # local development
npm run build && npm run start  # production build
node scripts/fetch-assets.mjs   # re-mirror original Squarespace images + video (skips existing files)
python scripts/qa.py http://localhost:3000 ./qa-out   # layout / anchor / redirect / booking checks + screenshots
```

`scripts/qa.py` needs Python Playwright and Google Chrome (`--reduced` tests reduced motion, `--checks-only` skips screenshots).

## Layout rule: one section = one screen

Every page block is exactly one screen tall (`--screen` = viewport minus the opaque, fixed header).
Use the `.fit` class on a section and give one element `flex-1` (usually the photo) to absorb leftover
height. Long lists become `.swipe` rows on small screens instead of stacking. Two sections may share a
screen inside a `data-screen-group` wrapper. `scripts/qa.py` fails if any block is taller or shorter than
the screen, or if anything fixed sits on top of content.

## Where things live

- `src/content/*` — every price, schedule, FAQ and contact detail. Edit content here, not in components.
- `src/content/events.ts` → `datedEvents` — add dated events with ISO dates; past ones hide automatically.
- `next.config.ts` — redirects from the old Squarespace URLs (`/reviews-2`, `/new-page`, `/book-now`, …).
- Booking buttons open a sheet that sends a prefilled WhatsApp message (email fallback); no backend.

Typeface: Comfortaa, the face used in the Apneista wordmark. Palette from the original theme: black, white, sky `#8DB5DE`, deep `#146CAF`, mist `#EBEBEF`.
