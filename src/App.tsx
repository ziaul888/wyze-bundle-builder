import { useEffect, useMemo, useState } from 'react'
import {
  DEFAULT_PLAN_ID,
  DEFAULT_QTY,
  PLANS,
  PRODUCTS,
  STEPS,
  planById,
  productTotal,
} from './data'
import { loadSystem, saveSystem } from './lib/storage'
import { computeTotals } from './lib/totals'
import { StepIcon } from './components/Illustration'
import { LearnMoreModal, type ModalTarget } from './components/LearnMoreModal'
import { PlanCard } from './components/PlanCard'
import { ProductCard } from './components/ProductCard'
import { ReviewPanel } from './components/ReviewPanel'

export default function App() {
  const [qty, setQtyState] = useState<Record<string, number>>({ ...DEFAULT_QTY })
  const [variantSel, setVariantSel] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {}
    for (const p of PRODUCTS) {
      if (p.variants.length > 0) initial[p.id] = p.variants[0]
    }
    return initial
  })
  const [planId, setPlanId] = useState<string>(DEFAULT_PLAN_ID)
  const [openStep, setOpenStep] = useState<number>(1)
  const [modal, setModal] = useState<ModalTarget>(null)
  const [checkoutMsg, setCheckoutMsg] = useState(false)
  const [saveMsg, setSaveMsg] = useState(false)
  const [saveFailed, setSaveFailed] = useState(false)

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
    setQtyState((prev) => ({ ...prev, [key]: Math.max(0, Math.min(99, next)) }))
  }

  const stepCount = (n: number): number => {
    if (n === 2) return planId === 'none' ? 0 : 1
    return PRODUCTS.filter((p) => p.step === n && productTotal(qty, p) > 0).length
  }

  const goToStep = (n: number) => {
    setOpenStep(n)
    if (n > 0) {
      requestAnimationFrame(() => {
        document.querySelector(`[data-step="${n}"]`)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      })
    }
  }

  return (
    <main className="page">
      <h1 className="mobile-title">Let&rsquo;s get started!</h1>
      <div className="layout">
        <div className="builder-col" aria-label="Bundle builder steps">
          {STEPS.map((step) => {
            const isOpen = openStep === step.n
            return (
              <section className={isOpen ? 'step is-open' : 'step'} data-step={step.n} key={step.n}>
                <button
                  type="button"
                  className="step-head"
                  id={`step-head-${step.n}`}
                  aria-expanded={isOpen}
                  aria-controls={`step-panel-${step.n}`}
                  onClick={() => setOpenStep(isOpen ? 0 : step.n)}
                >
                  <span className="step-head-top">
                    <span className="step-kicker">Step {step.n} of 4</span>
                  </span>
                  <span className="step-head-row">
                    <span className="step-head-main">
                      <span className="step-title-row">
                        <span className="step-icon">
                          <StepIcon name={step.icon} />
                        </span>
                        <span className="step-title">{step.title}</span>
                      </span>
                    </span>
                    <span className="step-head-right">
                      <span className="selected-count">{stepCount(step.n)} selected</span>
                      <span className="chevron" aria-hidden="true">
                        <svg viewBox="0 0 12 8" fill="currentColor" aria-hidden="true">
                          <path d="M1 1l5 5 5-5z" />
                        </svg>
                      </span>
                    </span>
                  </span>
                </button>

                <div
                  className="step-body"
                  id={`step-panel-${step.n}`}
                  role="region"
                  aria-labelledby={`step-head-${step.n}`}
                  hidden={!isOpen}
                >
                  {step.n === 2 ? (
                    <div className="plan-list" role="radiogroup" aria-label="Choose your plan">
                      {PLANS.map((plan) => (
                        <PlanCard
                          key={plan.id}
                          plan={plan}
                          selected={planId === plan.id}
                          onSelect={setPlanId}
                          onLearnMore={(id) => setModal({ kind: 'plan', id })}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className={step.n === 1 ? 'card-grid' : 'card-grid cols-3'}>
                      {PRODUCTS.filter((p) => p.step === step.n).map((p) => (
                        <ProductCard
                          key={p.id}
                          product={p}
                          qty={qty}
                          variant={variantSel[p.id] ?? p.variants[0] ?? 'White'}
                          onQty={setQty}
                          onVariant={(id, value) =>
                            setVariantSel((prev) => ({ ...prev, [id]: value }))
                          }
                          onLearnMore={(id) => setModal({ kind: 'product', id })}
                        />
                      ))}
                    </div>
                  )}

                  <div className="next-wrap">
                    <button
                      type="button"
                      className="next-btn"
                      onClick={() => {
                        if (step.nextStep > 0) goToStep(step.nextStep)
                        else
                          document
                            .querySelector('.review-col')
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }}
                    >
                      {step.nextLabel} <span aria-hidden="true">&rarr;</span>
                    </button>
                  </div>
                </div>
              </section>
            )
          })}
        </div>

        <ReviewPanel
          qty={qty}
          planId={planId}
          totals={totals}
          onQty={setQty}
          onCheckout={() => {
            setSaveMsg(false)
            setSaveFailed(false)
            setCheckoutMsg(true)
          }}
          onSave={() => {
            setCheckoutMsg(false)
            const ok = saveSystem({ qty, variantSel, planId })
            setSaveMsg(ok)
            setSaveFailed(!ok)
          }}
          checkoutMsg={checkoutMsg}
          saveMsg={saveMsg}
          saveFailed={saveFailed}
        />
      </div>

      <LearnMoreModal
        target={modal}
        qty={qty}
        variantSel={variantSel}
        planId={planId}
        onQty={setQty}
        onClose={() => setModal(null)}
      />
    </main>
  )
}
