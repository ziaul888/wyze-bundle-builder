# Wyze Bundle Builder

A 4-step bundle builder for a Wyze home security system: pick cameras, a plan,
sensors and accessories, and watch the **"Your security system"** review panel
update live. Next.js (App Router) + React + TypeScript, no dependencies beyond
React and Next.js.

Submission for the **Frontend Take-Home — Bundle Builder** (ecomexperts-io),
reproducing the "Frontend Test Figma" frames — desktop follows Frame 1735
(two-column), tablet/mobile follows Frame 1736 (stacked).

## Run it

```bash
npm install
npm run dev      # dev server at http://localhost:3000
npm run build    # type-check + production build
npm run start    # serve the production build
```

Requires Node 18+ (developed on Node 24).

## What it does

- **Step 1 — Choose your cameras.** Five camera cards with save badge,
  description + Learn More modal, colour variants, quantity stepper and
  struck-through compare price. A card with quantity > 0 gets a purple border.
- **Step 2 — Choose your plan.** Single-select: Cam Unlimited, Cam Plus, No plan.
- **Step 3 — Choose your sensors.** Motion Sensor, Sense Hub, Entry Sensor.
- **Step 4 — Add extra protection.** MicroSD cards (256GB / 128GB), Solar Panel.
- **Review panel.** Live lines per variant (White ×1 and Black ×1 show as two
  lines), steppers synced both ways with the builder, Fast Shipping $5.99 →
  FREE, 100% satisfaction guarantee seal, financing "as low as $19.19/mo",
  live totals and the green **"Congrats! You're saving $50.92..."** callout.
- **Checkout** shows a prototype confirmation — no order is placed.
  **Save my system for later** persists to `localStorage` and restores on reload.

## Totals — computed live, never hardcoded

Totals come from `src/lib/totals.ts` (unit price × quantity, plus the plan's
first month). Default bundle:

| Line | Compare | Sale |
| --- | --- | --- |
| Wyze Cam v4 (White) ×1 | $35.98 | $27.98 |
| Wyze Cam Pan v3 (White) ×2 | $79.96 | $69.96 |
| Wyze Sense Motion Sensor ×2 | $59.98 | $59.98 |
| Wyze Sense Hub (Required) ×1 | $29.92 | FREE |
| Wyze MicroSD Card (256GB) ×2 | $41.96 | $41.96 |
| Cam Unlimited | $12.99/mo | $9.99/mo |
| **Total** | **$260.79** | **$209.87** |
| **Saving** | | **$50.92** |

## Decisions & tradeoffs

- **Pan v3 price correction.** Figma's review panel prices 2× Pan v3 at
  $57.98 / $47.98, but its own card says $39.98 / $34.98 each. This repo uses
  the card prices everywhere — the only reading under which Figma's own
  totals ($260.79 → $209.87) add up.
- **Steps 2–4 inferred.** Figma shows only Step 1 expanded; Steps 2–4 were
  inferred from the review panel and marked `inferred: true` in
  `src/data.json` (Cam Plus / No plan, Entry Sensor, 128GB card and Solar
  Panel added as sensible extras so each step is a real choice).
- **Data in one place.** Everything lives in `src/data.json`; `src/data.ts`
  is the typed layer, `src/lib/totals.ts` a pure function over it.
- **Per-variant quantities.** Quantities are tracked per (product, variant),
  so White ×2 stays in the review panel when you switch a card to Black.
- **No extra dependencies.** Plain CSS, no state library or CSS framework.
- **Layout.** Desktop (≥1200px) is Frame 1735 two-column with a sticky
  review; below that it's Frame 1736 stacked. Full measurements and Figma
  notes: `docs/figma-notes.md`.
- **Product art.** Real photos in `public/products/` (Wyze store, Home Depot,
  Amazon, Walmart, Consumer Reports), with an SVG fallback if one fails to
  load. Two limits: the doorbell photo shows the black model with its chime;
  the 128GB card reuses the 256GB photo.

## Not finished

- **No backend.** Checkout is a prototype confirmation only. "Save my
  system" persists to `localStorage` (`wyze-bundle-builder-v1`) and restores
  on load; nothing leaves the browser.

## Project structure

```
wyze-bundle-builder/
├── package.json            # dev / build / start / verify scripts
├── README.md
├── docs/figma-notes.md     # full Figma measurements & inconsistencies
├── public/products/        # real product photos
└── src/
    ├── app/
    │   ├── layout.tsx      # root layout
    │   ├── page.tsx        # renders App
    │   ├── globals.css     # style entry point — imports styles/ in cascade order
    │   └── styles/         # one file per area (base, cards, review,
    │                       # modal, desktop, responsive)
    ├── App.tsx             # page shell: accordion + review panel + modal
    ├── data.json           # catalogue: products, plans, steps, defaults
    ├── data.ts             # types + per-variant quantity helpers
    ├── hooks/useBundle.ts  # bundle state: qty, variants, plan, totals, save
    ├── lib/totals.ts       # live-totals calculation
    ├── lib/storage.ts      # localStorage save / load
    └── components/         # ProductCard, PlanCard, PriceBlock, Stepper,
                            # ReviewPanel, LearnMoreModal, Illustration
```

## Verification

`npm run verify` checks the totals logic (defaults, recompute, per-variant
rules). `npm run build` type-checks and prerenders `/` as static content.
Verified from a clean clone: `npm ci` → `npm run verify` → `npm run build`
→ `npm run start` serves HTTP 200 with the default totals on the page.
