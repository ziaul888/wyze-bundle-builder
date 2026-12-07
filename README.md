# Wyze Bundle Builder

A 4-step bundle builder for a Wyze home security system: pick cameras, a plan,
sensors and accessories, and watch the **"Your security system"** review
panel update live. Built as a Next.js (App Router) + React + TypeScript app with no
dependencies beyond React and Next.js.

This is a submission for the **Frontend Take-Home — Bundle Builder**
(ecomexperts-io), reproducing the "Frontend Test Figma" frames as a working
prototype — desktop follows Frame 1735 (two-column, 1440×1077) and
tablet/mobile follows Frame 1736 (stacked, 1440×1606).

## Run it

```bash
npm install
npm run dev      # Next.js dev server at http://localhost:3000, hot reload
npm run build    # type-check + production build into .next/
npm run start    # serve the production build locally
```

Requires Node 18+ (developed on Node 24).

## What it does

- **Step 1 — Choose your cameras.** Five camera cards with a save badge,
  description + Learn More modal, colour variant pills, quantity stepper, and
  a struck-through compare-at price in red. A card with quantity > 0 gets a
  purple border. On desktop the cards are horizontal (photo left) in a 2-up
  grid with stacked prices; on tablet/mobile they are vertical (photo on
  top) with inline prices.
- **Step 2 — Choose your plan.** Single-select plan cards (radio behaviour):
  Cam Unlimited, Cam Plus, No plan.
- **Step 3 — Choose your sensors.** Motion sensor, Sense Hub, Entry sensor.
- **Step 4 — Add extra protection.** MicroSD cards (256GB / 128GB) and a
  solar panel.
- **Review panel.** On desktop it sits in a sticky right-hand column
  (Frame 1735, single-column flow, no returns text block); on tablet/mobile
  it runs full-width below the builder (Frame 1736, two columns inside,
  with the 30-day returns block). CAMERAS / SENSORS / ACCESSORIES / PLAN
  sections with one line per variant (White ×1 and Black ×1 of the same
  camera show as two lines), steppers synced both ways with the builder,
  Fast Shipping $5.99 → FREE, the "100% Wyze satisfaction guarantee" seal,
  financing "as low as $19.19/mo" at the default bundle, live totals, and
  the green savings callout **"Congrats! You're saving $50.92 on your
  security bundle!"**
- **Checkout.** Shows a prototype confirmation inline — **no order is
  placed**. **Save my system for later** writes the configuration
  (quantities per variant, selected variants, plan) to `localStorage` and
  restores it exactly on the next visit — reload the page and the system is
  still there.
- **Tablet & mobile.** Below 1200px the layout stacks (Frame 1736):
  tablet gets 3-column cards with the review panel below in two columns
  inside and no mobile title; below 768px the **"Let's get started!"**
  heading appears, cards go 2 then 1 column, and the review collapses to
  one column.

## Totals — computed live, never hardcoded

Totals are computed in `src/lib/totals.ts` from **unit price × quantity**,
plus the selected plan's first month (the Figma review panel includes the
plan in the bundle total). Change any stepper — in a card or in the review
panel — and the compare total, actual total, savings and financing figure
recompute immediately.

Default bundle (as Figma's review panel shows it):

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

## ⚠️ Pan v3 price correction (Figma contradicts itself)

Figma's review panel prices **2× Wyze Cam Pan v3 as $57.98 / $47.98**, but
its own Step 1 card prices one Pan v3 at **$39.98 / $34.98** — 2× that is
$79.96 / $69.96, not $57.98 / $47.98. The review-panel figure matches no
unit price on the frame (it looks like a copy error: $57.98 is close to
2× $28.99, a price that appears nowhere in the design).

**This repo uses the card prices everywhere** ($39.98 / $34.98 per unit),
because the card is the price the customer actually chooses from. That is
why the default totals are **$260.79 → $209.87, saving $50.92** — the
totals Figma's own review panel prints — even though its Pan v3 *line*
doesn't add up to them. If you add up Figma's review-panel lines as printed
(Pan v3 at $57.98/$47.98), you get $238.79 / $187.87, which contradicts
Figma's own $260.79 / $209.87 totals. Using the card prices is the only
reading under which Figma's totals are internally consistent.

The correction is documented here and in the header comment of
`src/data.ts`.

## What Figma showed vs what was inferred

The Figma frame only shows Step 1 in full. **Steps 2–4 are collapsed with
no cards visible**, so their options were inferred from the review panel on
the same frame — the only place those products appear. Inferred items are
marked `inferred: true` in `src/data.json`:

| Step | Figma showed | Inferred from the review panel |
| --- | --- | --- |
| 1 — Cameras | All 5 cards, prices, badges, variants, default quantities | — |
| 2 — Plan | Collapsed; review panel shows Cam Unlimited $12.99/mo → $9.99/mo selected | Cam Unlimited (from review panel). Cam Plus $3.99/mo and No plan $0 added as sensible single-select alternatives so the step is a real choice, not a single pre-checked option. |
| 3 — Sensors | Collapsed | Motion Sensor ×2 $59.98, Sense Hub ×1 $29.92 → FREE (both from review panel). Entry Sensor $19.99 added as a sensible extra in the same style. |
| 4 — Accessories | Collapsed | MicroSD Card (256GB) ×2 $41.96 (from review panel). MicroSD 128GB $13.99 and Solar Panel $29.98 added as sensible extras in the same style. |

Unit prices for inferred review-panel lines were derived by dividing the
line total by its quantity (Motion Sensor $59.98 ÷ 2 = $29.99; MicroSD 256GB
$41.96 ÷ 2 = $20.98).

## Other Figma inconsistencies noticed

- **Pan v3 line vs card price** — see the correction above.
- **Hub price** — the review panel shows the Sense Hub as $29.92 struck
  through → FREE. $29.92 is an odd figure (the hub retails at $29.99 in
  Wyze's store); it is reproduced as printed, since the panel is the only
  source.
- **"Today 29 Nov" / stale dates** — not applicable here; this build has no
  dates.
- **Plan in the total** — the review panel adds the plan's monthly price
  into the one-off bundle total. That is reproduced as shown, not "fixed":
  the total is a first-month bundle price, and the financing pill is scaled
  from it (see below).

## Design decisions

- **Data in one place.** Every product, plan, price, variant and default
  quantity lives in `src/data.json` — a plain JSON file, per the brief —
  with `src/data.ts` as the typed layer over it (types + per-variant
  quantity helpers); `src/lib/totals.ts` is a pure function over that data,
  so prices can be corrected in one edit and the whole UI (cards, review
  lines, totals) follows.
- **No extra dependencies.** Next.js 15 (App Router) + React 18 only. No
  state library, no CSS framework — the styling is plain CSS ported from
  the delivered prototype, using the same tokens: Inter, white page, pale
  blue panels (`#e9effa`), white cards, purple/indigo primary `#5b34f2`,
  red struck-through compare prices, green savings callout.
- **Steppers sync both ways, per variant.** Quantities are tracked per
  (product, variant) line, not per product: the record key is
  `productId::Variant` (`cam-v4::White`) for products with variants, and
  just the product id for products without (the doorbell). The card stepper
  is bound to whichever variant is currently selected — add 2 of White,
  switch to Black and the stepper reads 0 while White ×2 stays in the
  review panel as its own line. The builder cards and the review-panel
  lines share that state in `App`, so changing either updates the other
  and the totals. The "N selected" counter counts distinct products with
  any variant above zero.
- **Accessibility.** Accordion steps use `aria-expanded` / `aria-controls`,
  the plan list is a `radiogroup`, steppers and variant pills are labelled
  buttons with `aria-pressed` / `aria-live`, the modal is a `role="dialog"`
  that closes on Escape or backdrop click, and focus outlines are visible.
- **Financing pill.** Figma shows "as low as $19.19/mo" at the default
  totals. The prototype scaled it with the bundle total, so this build does
  the same: `19.19 × (actual / 209.87)`, $0 when the bundle is empty.
  It is a display figure, not a payment calculation.
- **Product art.** The cards, review lines and Learn More modal use real
  product photos from `public/products/` (Wyze's own store images plus Home
  Depot, Amazon, Walmart and Consumer Reports listings, downloaded locally
  so the build does not hotlink anything). If a photo fails to load, the
  card falls back to the inline SVG illustration in
  `src/components/Illustration.tsx`. Two honest limits: the doorbell photo
  shows the black model with its chime, and the 128GB card reuses the
  256GB card photo (same card design).
- **Variant options.** Matched to Figma Frame 1736 at 200% zoom: each
  option is a small rounded rectangle (~25px high, ~6px corners) holding a
  thumbnail of the camera in that colour plus the colour name — not a full
  pill and no coloured dot. Selected is a pale mint fill with a thin muted
  teal border; unselected is white with a thin light-grey border. The
  mint/teal hexes are visual approximations (Figma Dev Mode was not
  available to read exact values). The mint look shows on a variant button
  while *that variant's* quantity is above 0 — a variant with no units
  shows no selection, as in Figma (the brief says not to worry about chip
  styling; the per-variant count is what the mint marks). Per-colour photos live in `public/products/variants/` (White
  reuses the main product photo); the Battery Cam Pro black thumbnail
  includes its white battery pack, as in the listing photo. The Duo Cam
  Doorbell has no variant row at all in Frame 1736, so none is rendered.
- **Desktop layout — Frame 1735 (added 2026-12-07).** At 1200px and up the
  layout is two-column: builder (max ~800px) left, review panel (412px)
  sticky on the right. The steps form one continuous white panel (no gaps,
  a single dark divider under each row); only the open step's header sits
  on a pale-blue strip, with a hairline divider under it. Cards are
  horizontal (photo ~100px left, title/description right) in a 2-up grid,
  with a lone odd card centred below at half width; prices are stacked
  (red strike above, current below, ~18px); steppers are 28px. The review
  panel is a single column: line names 16px, panel prices 15px strike /
  17px purple bold, totals 26px strike / 28px purple bold with the 72px
  rosette badge, and the 30-day returns text block is hidden (it exists
  only in Frame 1736). The 5-in-a-row grid from Frame 1736 no longer
  renders at any width.
- **Tablet/mobile layout — Frame 1736 (fixed 2026-12-07).** The layout is stacked:
  the steps sit on top and the review panel runs full-width below them.
  Collapsed steps are white rows with their own dark (#3B3B3B) top and
  bottom lines and ~30px of white space between rows — no single shared
  divider, no shadow; only the expanded step sits on its own pale-blue
  strip (rounded panel) with no divider under its header. Review-panel
  dividers (subtitle, line items) are #CED6DE. Divider colours sampled
  at 200% zoom, 2026-12-07. Each step header has the kicker
  in its own band above the title — no divider between kicker and title
  (that divider exists only in the mobile frame). Step titles are ~28px
  in both states. The chevron is a bare solid purple triangle (down when
  collapsed, up when open) — no square outline. Step 1 shows all 5
  cameras in one row of vertical cards (image on top, centred; title,
  description, variants, then stepper left and price right at the
  bottom); steps 3–4 use 3 columns. Selected cards have a flat 2px
  purple border, no glow; unselected are 1px light grey. Steppers are
  separate 25px square buttons with a pale grey-blue fill (28px white in
  the review panel), not a pill. Builder and panel prices are INLINE
  (~20px / ~17px: red or grey strike, then the current price beside it).
  Card photos sit directly on white (no grey tile). Variant thumbnails
  are cover-cropped so the camera fills the tiny thumb. The review panel
  is two columns inside: line items left (~56%), guarantee + totals +
  checkout right. The guarantee block pairs the big rosette "100% Wyze
  satisfaction guarantee" badge (~120px, with "Try worry-free for 30
  days" around its rim) with the "30-day hassle-free returns" text block
  to its right. Totals are 24px strike / 32px purple bold; the finance
  pill is ~15px; Checkout is ~55px tall with ~20px bold text. Review
  line names are 18px with 13px variants; the plan line reads "Cam"
  black + "Unlimited" purple bold at 20px. Content is ~1360px wide with
  40px outer padding. The Next button keeps the CORRECT label "Next:
  Choose your plan" (Frame 1736's own button wrongly says "Choose your
  sensors"). The user's screenshot showed steps 2 and 4 with up-triangles
  while 1 and 3 point down; treated as a Figma slip — collapsed chevrons
  all point down, open ones up. All sizes are zoom estimates — Figma Dev
  Mode was not available.
- **No backend.** Checkout is a prototype confirmation only — no order is
  placed. "Save my system for later" persists to `localStorage` (key
  `wyze-bundle-builder-v1`, in `src/lib/storage.ts`) and restores on load;
  the restore runs after mount (client-only), so a saved system briefly
  shows the defaults first. A missing, corrupt or stale save falls back
  to the defaults. Nothing leaves the browser.

## Project structure

```
wyze-bundle-builder/
├── package.json                # dev / build / start / verify scripts
├── next.config.mjs             # Next.js config
├── tsconfig.json
├── .gitignore                  # node_modules, .next
├── README.md
├── public/
│   └── products/               # Real product photos (see Product art)
└── src/
    ├── app/
    │   ├── layout.tsx          # Root layout, metadata, Inter font, globals.css
    │   ├── page.tsx            # Client-component entry, renders <App />
    │   └── globals.css         # All styling (ported from the prototype)
    ├── App.tsx                 # Builder state, accordion, modal wiring
    ├── data.json               # Catalogue: products, plans, steps, defaults
    ├── data.ts                 # Types + per-variant quantity helpers over data.json
    ├── lib/
    │   ├── totals.ts           # Pure live-totals calculation
    │   └── storage.ts          # localStorage save / load for "Save my system"
    └── components/
        ├── Illustration.tsx    # Real product photos + SVG fallback + step icons
        ├── Stepper.tsx         # Quantity stepper (card + review sizes)
        ├── ProductCard.tsx     # Camera/sensor/accessory card + PriceBlock
        ├── PlanCard.tsx        # Single-select plan card
        ├── ReviewPanel.tsx     # "Your security system" panel
        └── LearnMoreModal.tsx  # Product/plan detail modal
```

## Verification

`npm run build` runs the Next.js production build (type-checking included;
the `/` route prerenders as static content). The totals logic is covered
by a runtime check in `scripts/verify-totals.mjs` (bundles
`src/lib/totals.ts` with esbuild — now an explicit devDependency — and asserts
the default totals, a quantity-change recompute, and the per-variant rules
(a variant split sums to the same total; adding a second variant leaves the
first untouched) — see that file for the exact assertions). The production build was also served with
`npm run start` and the rendered page checked over HTTP (200): it contains
$260.79, $209.87, the $50.92 savings callout, all step titles and all
review-panel sections. No headless browser (Chromium/Playwright)
was available in this VM, so the totals were verified in the rendered
output rather than by clicking in a live browser — the quantity-stepper
recompute is exercised by the `verify-totals` check above, which uses the
same `computeTotals` the UI renders from. The desktop/tablet layout split
was verified in the built CSS (min-width:1200px two-column with a sticky
review, 2-up grid, stacked prices and the returns block hidden; tablet
3-column cards at ≤1199px, mobile title and single-column review at
≤767px, 2-column cards at ≤640px); the visual check at 1440px and 768px
was done on the prototype, not on this repo's build.
