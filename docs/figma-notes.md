# Figma notes (moved out of the README to keep it short)

Detail record for the "Frontend Test Figma" frames the prototype reproduces.
All sizes are zoom estimates — Figma Dev Mode was not available, so exact
hex/px/font values could not be read, except the divider colours below,
which were pixel-sampled.

## Frames

Page "Bundle Builder": Frame 1735 (1440×1077, two-column), Frame 1736
(1440×1606, stacked), iPhone 13 & 14 - 35 (390×1252, mobile; all steps
collapsed, title "Let's get started!"). Neither 1735 nor 1736 is labelled
tablet/desktop/mobile anywhere in Figma — the split used here (desktop =
1735, tablet/mobile = 1736) is the builder's reading, confirmed by the user.

Step 1 is the only expanded step in every frame; Steps 2–4 are collapsed
everywhere, so their contents were inferred from the review panel (marked
`inferred: true` in `src/data.json`).

Step 1 exact data: Wyze Cam v4 — Save 22%, $35.98 → $27.98, qty 1, White /
Grey / Black; Wyze Cam Pan v3 — Save 12%, $39.98 → $34.98, qty 2, White /
Black; Wyze Cam Floodlight v2 — Save 22%, $89.98 → $69.98, qty 0, White /
Black; Wyze Duo Cam Doorbell — $69.98, qty 0, no variant row in either
frame; Wyze Battery Cam Pro — $89.98 (single price, no compare), qty 0,
White / Black.

Step descriptions (in `src/data.json`): v4 "The clearest Wyze Cam ever
made."; Pan v3 "360° pan and 180° tilt security camera."; Floodlight "2K
floodlight camera with a 160° wide-angle view for your garage."; Duo "Two
cameras. Two views. Double the porch protection."; Battery "Protect
anywhere. See everything in 2.5K HDR. No power outlet or electrician
needed."

## Desktop layout — Frame 1735

At 1200px and up the layout is two-column: builder (max ~800px) left, review
panel (412px) sticky on the right. The steps form one continuous white panel
(no gaps, a single dark divider under each row); only the open step's header
sits on a pale-blue strip, with a hairline divider under it. Cards are
horizontal (photo ~100px left, title/description right) in a 2-up grid, with
a lone odd card centred below at half width; prices are stacked (red strike
above, current below, ~18px); steppers are 28px. The review panel is a
single column: line names 16px, panel prices 15px strike / 17px purple bold,
totals 26px strike / 28px purple bold with the 72px rosette badge, and the
30-day returns text block is hidden (it exists only in Frame 1736). The
5-in-a-row grid from Frame 1736 no longer renders at any width.

Builder ~55–58% / review ~28–30%, gap ~24–32px; cards white, radius
12–16px, padding 16–20px; selected = flat 2px violet-purple border, no glow;
photo left ~90–110px; title bold ~18–20px; Next button white, ~1.5px purple
border, purple text ~16px, height 44–48px, width 230–250px; step headers
kicker ~11–13px caps, title ~28–32px expanded / ~24–28px collapsed,
hairline dividers; review panel pale blue fill, radius 12–16px, padding
24–28px; line thumb 48–56px; name 16–17px, variant 13–14px; panel prices
side-by-side (grey strike 15–16px, purple bold 17–18px); plan line "Cam"
black + "Unlimited" purple bold ~20px; totals rosette ~70–80px + finance
pill + totals 26–30px; Checkout ~52–56px; NO returns text block in 1735.

## Tablet/mobile layout — Frame 1736

Stacked: the steps sit on top and the review panel runs full-width below
them. Collapsed steps are white rows with their own dark (#3B3B3B) top and
bottom lines and ~30px of white space between rows — no single shared
divider, no shadow; only the expanded step sits on its own pale-blue strip
(rounded panel) with no divider under its header. Review-panel dividers
(subtitle, line items) are #CED6DE. Divider colours sampled at 200% zoom,
2026-12-07. Each step header has the kicker in its own band above the title
— no divider between kicker and title (that divider exists only in the
mobile frame). Step titles are ~28px in both states. The chevron is a bare
solid purple triangle (down when collapsed, up when open) — no square
outline. Step 1 shows all 5 cameras in one row of vertical cards (image on
top, centred; title, description, variants, then stepper left and price
right at the bottom); steps 3–4 use 3 columns. Selected cards have a flat
2px purple border, no glow; unselected are 1px light grey. Steppers are
separate 25px square buttons with a pale grey-blue fill (28px white in the
review panel), not a pill. Builder and panel prices are INLINE (~20px /
~17px: red or grey strike, then the current price beside it). Card photos
sit directly on white (no grey tile). Variant thumbnails are cover-cropped
so the camera fills the tiny thumb. The review panel is two columns inside:
line items left (~56%), guarantee + totals + checkout right. The guarantee
block pairs the big rosette "100% Wyze satisfaction guarantee" badge
(~120px, with "Try worry-free for 30 days" around its rim) with the "30-day
hassle-free returns" text block to its right. Totals are 24px strike / 32px
purple bold; the finance pill is ~15px; Checkout is ~55px tall with ~20px
bold text. Review line names are 18px with 13px variants; the plan line
reads "Cam" black + "Unlimited" purple bold at 20px. Content is ~1360px
wide with 40px outer padding. The Next button keeps the CORRECT label
"Next: Choose your plan" (Frame 1736's own button wrongly says "Choose your
sensors"). The user's screenshot showed steps 2 and 4 with up-triangles
while 1 and 3 point down; treated as a Figma slip — collapsed chevrons all
point down, open ones up.

## Variant choice-box

Matched to Frame 1736 at 200% zoom: each option is a small rounded
rectangle (~25px high, ~6px corners) holding a thumbnail of the camera in
that colour plus the colour name — not a full pill and no coloured dot.
Selected is a pale mint fill with a thin muted teal border; unselected is
white with a thin light-grey border. The mint/teal hexes are visual
approximations (Figma Dev Mode was not available to read exact values). The
mint look shows on a variant button while *that variant's* quantity is
above 0 — a variant with no units shows no selection, as in Figma.
Per-colour photos live in `public/products/variants/` (White reuses the main
product photo); the Battery Cam Pro black thumbnail includes its white
battery pack, as in the listing photo. The Duo Cam Doorbell has no variant
row at all in Frame 1736, so none is rendered.

## Figma inconsistencies noticed

- **Pan v3 line vs card price.** The review panel prices 2× Pan v3 as
  $57.98 / $47.98, but its own Step 1 card prices one Pan v3 at $39.98 /
  $34.98 — 2× that is $79.96 / $69.96, not $57.98 / $47.98. The review-panel
  figure matches no unit price on the frame (it looks like a copy error:
  $57.98 is close to 2× $28.99, a price that appears nowhere in the
  design). This repo uses the card prices everywhere; see the README for
  the full working.
- **Hub price.** The review panel shows the Sense Hub as $29.92 struck
  through → FREE. $29.92 is an odd figure (the hub retails at $29.99 in
  Wyze's store); it is reproduced as printed, since the panel is the only
  source.
- **Plan in the total.** The review panel adds the plan's monthly price into
  the one-off bundle total. That is reproduced as shown, not "fixed": the
  total is a first-month bundle price, and the financing pill is scaled
  from it (19.19 × (actual / 209.87), $0 when the bundle is empty).
- **Alternating chevrons.** The user's screenshot showed steps 2 and 4 with
  up-triangles while 1 and 3 point down; treated as a Figma copy-paste slip
  — collapsed chevrons all point down, open ones up.

## Other decisions kept here

- **Accessibility.** Accordion steps use `aria-expanded` / `aria-controls`,
  the plan list is a `radiogroup`, steppers and variant pills are labelled
  buttons with `aria-pressed` / `aria-live`, the modal is a `role="dialog"`
  that closes on Escape or backdrop click, and focus outlines are visible.
- **Financing pill.** Figma shows "as low as $19.19/mo" at the default
  totals. The prototype scaled it with the bundle total, so this build does
  the same: `19.19 × (actual / 209.87)`, $0 when the bundle is empty. It is
  a display figure, not a payment calculation.
- **localStorage restore.** Save writes the configuration (quantities per
  variant, selected variants, plan) to `localStorage` (key
  `wyze-bundle-builder-v1`, in `src/lib/storage.ts`) and restores it on
  load; the restore runs after mount (client-only), so a saved system
  briefly shows the defaults first. A missing, corrupt or stale save falls
  back to the defaults.
