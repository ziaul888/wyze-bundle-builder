import { useEffect, useMemo, useState } from 'react'
import {
  DEFAULT_PLAN_ID,
  DEFAULT_QTY,
  MAX_QTY,
  NO_PLAN_ID,
  PRODUCTS,
  planById,
  productTotal,
} from '../data'
import { loadSystem, saveSystem } from '../lib/storage'
import { computeTotals, type Totals } from '../lib/totals'

export interface Bundle {
  /** Quantities per (product, variant) line key, e.g. "cam-v4::White". */
  qty: Record<string, number>
  /** The selected colour variant per product id. */
  variantSel: Record<string, string>
  /** The chosen plan id. */
  planId: string
  /** Live totals, recomputed from qty + planId. */
  totals: Totals
  /** Set one line's quantity, clamped to 0..MAX_QTY. */
  setQty: (key: string, next: number) => void
  /** Select a colour variant for a product. */
  setVariant: (id: string, value: string) => void
  /** Select a plan. */
  setPlanId: (id: string) => void
  /** How many distinct products/plans count as "selected" in step n. */
  stepCount: (n: number) => number
  /** Persist the current configuration; false when storage is blocked. */
  save: () => boolean
}

/**
 * The bundle's state, separated from the page UI.
 *
 * App.tsx keeps only transient UI state (which step is open, the modal,
 * the checkout/save confirmations). Everything about the system itself —
 * quantities, variants, plan, totals, restore-on-load and save — lives
 * here, so the data rules can be read and tested without rendering.
 */
export function useBundle(): Bundle {
  const [qty, setQtyState] = useState<Record<string, number>>({ ...DEFAULT_QTY })
  const [variantSel, setVariantSel] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {}
    for (const p of PRODUCTS) {
      if (p.variants.length > 0) initial[p.id] = p.variants[0]
    }
    return initial
  })
  const [planId, setPlanId] = useState<string>(DEFAULT_PLAN_ID)

  // Restore a saved system on load. Client-only: localStorage does not
  // exist during the server prerender, so this runs after mount (the page
  // briefly shows the defaults first when a save exists).
  useEffect(() => {
    const saved = loadSystem()
    if (!saved) return
    setQtyState(saved.qty)
    const sel: Record<string, string> = {}
    for (const p of PRODUCTS) {
      if (p.variants.length === 0) continue
      const v = saved.variantSel[p.id]
      sel[p.id] = p.variants.includes(v) ? v : p.variants[0]
    }
    setVariantSel(sel)
    setPlanId(planById(saved.planId) ? saved.planId : DEFAULT_PLAN_ID)
  }, [])

  const totals = useMemo(() => computeTotals(qty, planId), [qty, planId])

  // `key` is a (product, variant) line key, e.g. "cam-v4::White" or
  // "duo-doorbell" — see qtyKey in data.ts.
  const setQty = (key: string, next: number) => {
    setQtyState((prev) => ({ ...prev, [key]: Math.max(0, Math.min(MAX_QTY, next)) }))
  }

  const setVariant = (id: string, value: string) => {
    setVariantSel((prev) => ({ ...prev, [id]: value }))
  }

  const stepCount = (n: number): number => {
    if (n === 2) return planId === NO_PLAN_ID ? 0 : 1
    return PRODUCTS.filter((p) => p.step === n && productTotal(qty, p) > 0).length
  }

  const save = (): boolean => saveSystem({ qty, variantSel, planId })

  return { qty, variantSel, planId, totals, setQty, setVariant, setPlanId, stepCount, save }
}
