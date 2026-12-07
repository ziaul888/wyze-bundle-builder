/**
 * "Save my system for later" — client-side persistence.
 *
 * Only the shopper's configuration is stored: quantities per (product,
 * variant) line, the selected variant per product, and the chosen plan.
 * Nothing is written until the shopper clicks "Save my system for later";
 * on load, a saved system is restored exactly as it was left. A missing,
 * corrupt or stale save falls back to the defaults — it can never break
 * the page.
 */

export interface SavedSystem {
  qty: Record<string, number>
  variantSel: Record<string, string>
  planId: string
}

const STORAGE_KEY = 'wyze-bundle-builder-v1'

export function saveSystem(system: SavedSystem): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(system))
    return true
  } catch {
    return false
  }
}

export function loadSystem(): SavedSystem | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<SavedSystem>
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      typeof parsed.qty !== 'object' ||
      parsed.qty === null ||
      typeof parsed.variantSel !== 'object' ||
      parsed.variantSel === null ||
      typeof parsed.planId !== 'string'
    ) {
      return null
    }
    // Keep only well-formed entries: quantities must be finite numbers.
    const qty: Record<string, number> = {}
    for (const [k, v] of Object.entries(parsed.qty)) {
      if (typeof v === 'number' && Number.isFinite(v)) {
        qty[k] = Math.max(0, Math.floor(v))
      }
    }
    const variantSel: Record<string, string> = {}
    for (const [k, v] of Object.entries(parsed.variantSel)) {
      if (typeof v === 'string') variantSel[k] = v
    }
    return { qty, variantSel, planId: parsed.planId }
  } catch {
    return null
  }
}
