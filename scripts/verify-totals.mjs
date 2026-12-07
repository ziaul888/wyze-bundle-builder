#!/usr/bin/env node
/**
 * Runtime check for the live-totals logic (src/lib/totals.ts).
 *
 * Bundles a tiny entry (computeTotals + DEFAULT_QTY) with the project's
 * esbuild (no extra deps), then asserts:
 *   1. Default bundle: compare $260.79, actual $209.87, savings $50.92,
 *      financing $19.19/mo.
 *   2. A quantity change recomputes: Pan v3 White 2 → 3 adds one unit
 *      ($34.98 sale / $39.98 compare) → $300.77 / $244.85, saving $55.92.
 *   3. Empty bundle (all quantities 0, no plan): $0 / $0 saved.
 *   4. Per-variant quantities: Pan v3 split White x2 + Black x1 sums to the
 *      same totals as White x3, and adding a second variant (Cam v4 Black
 *      x1) leaves the first (White x1) untouched.
 *
 * Run:  node scripts/verify-totals.mjs
 * (requires node_modules to be installed first: npm install)
 */
import { build } from 'esbuild'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const dir = mkdtempSync(join(tmpdir(), 'wyze-totals-'))
const entry = join(dir, 'entry.ts')
writeFileSync(
  entry,
  `export { computeTotals } from ${JSON.stringify(resolve('src/lib/totals.ts'))}\n` +
    `export { DEFAULT_QTY } from ${JSON.stringify(resolve('src/data.ts'))}\n`,
)
const out = join(dir, 'bundle.mjs')
await build({
  entryPoints: [entry],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: out,
  logLevel: 'silent',
})

const { computeTotals, DEFAULT_QTY } = await import(pathToFileURL(out).href)

function check(label, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want)
  console.log(`${ok ? 'PASS' : 'FAIL'} ${label}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`)
  if (!ok) process.exitCode = 1
}

const def = computeTotals(DEFAULT_QTY, 'unlimited')
check('default compare', def.compare, 260.79)
check('default actual', def.actual, 209.87)
check('default savings', def.savings, 50.92)
check('default finance/mo', def.financeMonthly, 19.19)

const bumped = computeTotals({ ...DEFAULT_QTY, 'cam-pan-v3::White': 3 }, 'unlimited')
check('pan-v3 White x3 compare', bumped.compare, 300.77)
check('pan-v3 White x3 actual', bumped.actual, 244.85)
check('pan-v3 White x3 savings', bumped.savings, 55.92)

// Per-variant quantities: splitting Pan v3 across White x2 + Black x1 must
// give the same totals as White x3, and adding a second variant must not
// disturb the first.
const split = computeTotals(
  { ...DEFAULT_QTY, 'cam-pan-v3::White': 2, 'cam-pan-v3::Black': 1 },
  'unlimited',
)
check('pan-v3 split White x2 + Black x1 compare', split.compare, 300.77)
check('pan-v3 split White x2 + Black x1 actual', split.actual, 244.85)
check('pan-v3 split White x2 + Black x1 savings', split.savings, 55.92)

const secondVariant = computeTotals({ ...DEFAULT_QTY, 'cam-v4::Black': 1 }, 'unlimited')
check('cam-v4 White x1 + Black x1 compare', secondVariant.compare, 296.77)
check('cam-v4 White x1 + Black x1 actual', secondVariant.actual, 237.85)
check('cam-v4 White x1 + Black x1 savings', secondVariant.savings, 58.92)

const empty = computeTotals(
  Object.fromEntries(Object.keys(DEFAULT_QTY).map((k) => [k, 0])),
  'none',
)
check('empty bundle actual', empty.actual, 0)
check('empty bundle savings', empty.savings, 0)

console.log(process.exitCode ? 'verify-totals: FAILED' : 'verify-totals: all checks passed')
