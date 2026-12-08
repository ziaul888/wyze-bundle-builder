import { useState } from 'react'
import { PLANS, PRODUCTS, STEPS } from './data'
import { useBundle } from './hooks/useBundle'
import { StepIcon } from './components/Illustration'
import { LearnMoreModal, type ModalTarget } from './components/LearnMoreModal'
import { PlanCard } from './components/PlanCard'
import { ProductCard } from './components/ProductCard'
import { ReviewPanel } from './components/ReviewPanel'

/**
 * The page shell: accordion steps on the left, live review panel on the
 * right, Learn More modal on top.
 *
 * The bundle itself (quantities, variants, plan, totals, save/restore)
 * lives in useBundle(); this component keeps only transient UI state —
 * which step is open, the modal, and the checkout/save confirmations.
 */
export default function App() {
  const bundle = useBundle()
  const { qty, variantSel, planId, totals } = bundle
  const [openStep, setOpenStep] = useState<number>(1)
  const [modal, setModal] = useState<ModalTarget>(null)
  const [checkoutMsg, setCheckoutMsg] = useState(false)
  const [saveMsg, setSaveMsg] = useState(false)
  const [saveFailed, setSaveFailed] = useState(false)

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
                      <span className="selected-count">{bundle.stepCount(step.n)} selected</span>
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
                          onSelect={bundle.setPlanId}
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
                          onQty={bundle.setQty}
                          onVariant={bundle.setVariant}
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
                      {step.nextLabel}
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
          onQty={bundle.setQty}
          onCheckout={() => {
            setSaveMsg(false)
            setSaveFailed(false)
            setCheckoutMsg(true)
          }}
          onSave={() => {
            setCheckoutMsg(false)
            const ok = bundle.save()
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
        onQty={bundle.setQty}
        onClose={() => setModal(null)}
      />
    </main>
  )
}
