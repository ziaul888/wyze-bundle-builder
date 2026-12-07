import { BASE_FINANCE, BASE_TOTAL, PRODUCTS, planById, productTotal } from '../data'

export interface Totals {
  /** Sum of compare-at prices (what the bundle would cost undiscounted). */
  compare: number
  /** Sum of sale prices — the price the customer actually pays. */
  actual: number
  /** compare - actual. */
  savings: number
  /** "As low as …/mo" financing figure, scaled from the Figma default. */
  financeMonthly: number
}

/** Round to cents to avoid floating-point artefacts like 209.869999. */
function cents(n: number): number {
  return Math.round(n * 100) / 100
}

/**
 * Totals are always computed live from unit price × quantity — nothing is
 * hardcoded except the per-unit prices in data.ts. The plan is a monthly
 * subscription, but Figma's review panel adds its first month into the
 * bundle total, so this does the same (Cam Unlimited $9.99 / $12.99).
 */
export function computeTotals(
  qty: Record<string, number>,
  planId: string,
): Totals {
  let compare = 0
  let actual = 0
  for (const p of PRODUCTS) {
    // Quantities are per (product, variant) line; sum the variants.
    const q = productTotal(qty, p)
    if (q > 0) {
      actual += p.price * q
      compare += (p.compare ?? p.price) * q
    }
  }
  const plan = planById(planId)
  if (plan) {
    actual += plan.price
    compare += plan.compare ?? plan.price
  }
  const actualR = cents(actual)
  const compareR = cents(compare)
  return {
    compare: compareR,
    actual: actualR,
    savings: cents(compareR - actualR),
    financeMonthly: actualR > 0 ? cents((BASE_FINANCE * actualR) / BASE_TOTAL) : 0,
  }
}
