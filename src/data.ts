/**
 * Bundle-builder catalogue — the data layer.
 *
 * The catalogue itself lives in ./data.json (a plain JSON file, per the
 * brief: "data-driven from a JSON source you define"). This module adds the
 * TypeScript types and the small helpers the UI uses. No component hardcodes
 * per-product markup — everything renders from PRODUCTS / PLANS / STEPS.
 *
 * Step 1 (cameras) is transcribed exactly from the Figma frame (Frame 1736,
 * 1440x1606, stacked layout): card prices, compare-at prices, badges,
 * variants and the default quantities the review panel shows. The Duo Cam
 * Doorbell has no variant row in either Figma frame, so its variants are [].
 *
 * Steps 2–4 were collapsed in Figma with no cards visible, so their options
 * are inferred from the review panel on the same frame. Every inferred
 * product/plan is marked `inferred: true` and the README lists what Figma
 * showed vs what was inferred.
 *
 * PRICE CORRECTION — Wyze Cam Pan v3: Figma's review panel prices 2x Pan v3
 * as $57.98 / $47.98, contradicting its own Step 1 card ($39.98 / $34.98).
 * This repo uses the card prices everywhere: 2x Pan v3 = $79.96 / $69.96,
 * which gives the correct default totals $260.79 → $209.87, saving $50.92.
 * See README.md ("Pan v3 price correction") for the full working.
 *
 * PER-VARIANT QUANTITIES — quantities are tracked per (product, variant)
 * line, not per product. A line key is "productId::Variant" for products
 * with variants, and just "productId" for products without variants. The
 * card stepper is bound to whichever variant is currently selected, and the
 * review panel shows one line per variant with a count above zero — so
 * adding 2 of White and then switching to Black leaves White x2 in the
 * summary, and the stepper reads 0 for Black.
 */

import raw from './data.json'

export type ProductType =
  | 'camv4'
  | 'pan'
  | 'flood'
  | 'doorbell'
  | 'battery'
  | 'motion'
  | 'hub'
  | 'entry'
  | 'sd'
  | 'solar'
  | 'shield'

export interface Product {
  id: string
  step: 1 | 3 | 4
  group: 'Cameras' | 'Sensors' | 'Accessories'
  type: ProductType
  name: string
  badge: string
  desc: string
  /** Longer copy shown in the Learn More modal. */
  more: string
  variants: string[]
  /** Sale price per unit. */
  price: number
  /** Compare-at price per unit, or null when there is none. */
  compare: number | null
  /** Small note under the price, e.g. "each". */
  priceNote: string
  /** True when this option was inferred from the review panel, not shown on a Figma card. */
  inferred?: boolean
}

export interface Plan {
  id: string
  name: string
  tag: string
  desc: string
  more: string
  /** Price per month. */
  price: number
  compare: number | null
  inferred?: boolean
}

export interface StepDef {
  n: 1 | 2 | 3 | 4
  title: string
  icon: 'camera' | 'shield' | 'sensor' | 'grid'
  nextLabel: string
  nextStep: 0 | 2 | 3 | 4
}

export const STEPS = raw.steps as StepDef[]
export const PLANS = raw.plans as Plan[]
export const PRODUCTS = raw.products as Product[]

/** Default quantities, as shown selected in the Figma review panel. */
export const DEFAULT_QTY = raw.defaultQty as Record<string, number>

/** Cam Unlimited — the plan the Figma review panel shows selected. */
export const DEFAULT_PLAN_ID = raw.defaultPlanId as string

/** Free fast shipping, as shown in the review panel ($5.99 struck through). */
export const SHIPPING_COMPARE = raw.shippingCompare as number

/**
 * Financing pill at the Figma default totals: "as low as $19.19/mo".
 * The prototype scales it with the bundle total, so the same rule is kept
 * here: finance = 19.19 * (actual / 209.87), $0 when the bundle is empty.
 */
export const BASE_TOTAL = 209.87
export const BASE_FINANCE = 19.19

/** Largest quantity a stepper allows for one (product, variant) line. */
export const MAX_QTY = 99

/** The "No plan" plan id — Step 2 counts it as 0 selected, not 1. */
export const NO_PLAN_ID = 'none'

/**
 * The quantity-record key for one (product, variant) line. Products without
 * variants use just their product id, so the doorbell's key is
 * "duo-doorbell" and a White Cam v4's key is "cam-v4::White".
 */
export function qtyKey(productId: string, variant: string | null): string {
  return variant ? `${productId}::${variant}` : productId
}

/** How many of one variant of a product are in the bundle. */
export function variantCount(
  qty: Record<string, number>,
  product: Product,
  variant: string | null,
): number {
  return qty[qtyKey(product.id, variant)] ?? 0
}

/** Total units of a product across all its variants. */
export function productTotal(qty: Record<string, number>, product: Product): number {
  if (product.variants.length === 0) return qty[product.id] ?? 0
  return product.variants.reduce(
    (sum, v) => sum + (qty[qtyKey(product.id, v)] ?? 0),
    0,
  )
}

export interface ProductLine {
  /** The qty-record key for this line. */
  key: string
  /** The variant this line is for, or null for products without variants. */
  variant: string | null
  count: number
}

/**
 * One review-panel line per variant with a count above zero, in the
 * product's variant order. Switching the card to another variant never
 * removes these lines — each variant keeps its own count.
 */
export function productLines(qty: Record<string, number>, product: Product): ProductLine[] {
  if (product.variants.length === 0) {
    const count = qty[product.id] ?? 0
    return count > 0 ? [{ key: product.id, variant: null, count }] : []
  }
  return product.variants
    .map((v) => ({
      key: qtyKey(product.id, v),
      variant: v,
      count: qty[qtyKey(product.id, v)] ?? 0,
    }))
    .filter((line) => line.count > 0)
}

export function productById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function planById(id: string): Plan | undefined {
  return PLANS.find((p) => p.id === id)
}

export function variantColor(name: string): string {
  if (name === 'Black') return '#2b2f36'
  if (name === 'Grey') return '#a8b0ba'
  return '#ffffff'
}

export function money(n: number): string {
  return `$${n.toFixed(2)}`
}
