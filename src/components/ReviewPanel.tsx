import { useRef } from 'react'
import { money, PRODUCTS, planById, productLines, SHIPPING_COMPARE } from '../data'
import type { Totals } from '../lib/totals'
import { Illustration, ProductPhoto } from './Illustration'
import { Stepper } from './Stepper'

export function ReviewPanel({
  qty,
  planId,
  totals,
  onQty,
  onCheckout,
  onSave,
  checkoutMsg,
  saveMsg,
  saveFailed,
}: {
  qty: Record<string, number>
  planId: string
  totals: Totals
  onQty: (id: string, next: number) => void
  onCheckout: () => void
  onSave: () => void
  checkoutMsg: boolean
  saveMsg: boolean
  saveFailed: boolean
}) {
  const panelRef = useRef<HTMLElement>(null)
  const groups: Array<'Cameras' | 'Sensors' | 'Accessories'> = [
    'Cameras',
    'Sensors',
    'Accessories',
  ]
  const plan = planById(planId)

  return (
    <aside className="review-col" aria-label="Review your security system">
      <section className="review" ref={panelRef}>
        <div className="review-grid">
          <div className="review-left">
            <p className="review-kicker">Review</p>
            <h2 className="review-title">Your security system</h2>
            <p className="review-sub">
              Review your personalized protection system designed to keep what matters most safe.
            </p>

            <div>
              {groups.map((group) => {
                // One line per variant with a count above zero — switching
                // the card to another variant never removes a line.
                const lines = PRODUCTS.filter((p) => p.group === group).flatMap(
                  (p) => productLines(qty, p).map((line) => ({ product: p, line })),
                )
                if (lines.length === 0) return null
                return (
                  <div key={group}>
                    <h3 className="group-title">{group}</h3>
                    {lines.map(({ product: p, line }) => {
                      const lineActual = p.price * line.count
                      const lineCompare = (p.compare ?? p.price) * line.count
                      return (
                        <div className="line-item" key={line.key}>
                          <span className="line-thumb">
                            <ProductPhoto product={p} variant={line.variant ?? undefined} />
                          </span>
                          <span className="line-name">
                            {p.name}
                            {line.variant && (
                              <span className="line-variant">{line.variant}</span>
                            )}
                          </span>
                          <Stepper
                            id={line.key}
                            label={`${p.name}${line.variant ? ` ${line.variant}` : ''}`}
                            qty={line.count}
                            onChange={onQty}
                            small
                          />
                          <span className="line-price">
                            {lineCompare !== lineActual && (
                              <span className="line-compare">{money(lineCompare)}</span>
                            )}
                            {p.price === 0 && p.compare != null ? (
                              <span className="line-actual">FREE</span>
                            ) : (
                              <span className="line-actual">{money(lineActual)}</span>
                            )}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                )
              })}

              {plan && (
                <>
                  <h3 className="group-title">Plan</h3>
                  <div className="line-item">
                    <span className="line-thumb shield-thumb">
                      <Illustration type="shield" />
                    </span>
                    <span className="line-name plan-line">
                      {plan.id === 'unlimited' ? (
                        <>
                          Cam <span className="line-plan-unlimited">Unlimited</span>
                        </>
                      ) : (
                        plan.name
                      )}
                    </span>
                    <span className="line-price">
                      {plan.compare != null && (
                        <span className="line-compare">{money(plan.compare)}/mo</span>
                      )}
                      <span className="line-actual">
                        {plan.price === 0 ? '$0.00/mo' : `${money(plan.price)}/mo`}
                      </span>
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="shipping-row">
              <span className="ship-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M1 8h13v9H1zM14 11h4l3 3v3h-7z" />
                  <circle cx="6" cy="19" r="1.8" />
                  <circle cx="17.5" cy="19" r="1.8" />
                </svg>
              </span>
              <span className="ship-name">Fast Shipping</span>
              <span className="ship-price">
                <span className="line-compare">{money(SHIPPING_COMPARE)}</span>
                <span className="ship-free">FREE</span>
              </span>
            </div>
          </div>

          <div className="review-right">
            <div className="guarantee">
              <div className="guarantee-badge">
                <span className="rosette" aria-hidden="true">
                  <svg viewBox="0 0 64 64">
                    <defs>
                      <path
                        id="rosette-rim"
                        d="M 11 26 a 21 21 0 1 1 42 0 a 21 21 0 1 1 -42 0"
                        fill="none"
                      />
                    </defs>
                    <path fill="currentColor" opacity=".8" d="M24 42l-3 14 11-6 11 6-3-14-8 5z" />
                    <circle cx="32" cy="26" r="24" fill="currentColor" />
                    <text
                      fontSize="4.8"
                      fontWeight="700"
                      letterSpacing="1.1"
                      fill="#fff"
                      opacity=".95"
                      fontFamily="Inter,sans-serif"
                    >
                      <textPath href="#rosette-rim">TRY WORRY-FREE FOR 30 DAYS •</textPath>
                    </text>
                    <text
                      x="32"
                      y="27"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="800"
                      fill="#fff"
                      fontFamily="Inter,sans-serif"
                    >
                      100%
                    </text>
                    <text
                      x="32"
                      y="32"
                      textAnchor="middle"
                      fontSize="5"
                      fontWeight="700"
                      fill="#fff"
                      fontFamily="Inter,sans-serif"
                      className="rosette-caption"
                    >
                      Wyze
                    </text>
                    <text
                      x="32"
                      y="37"
                      textAnchor="middle"
                      fontSize="5"
                      fontWeight="700"
                      fill="#fff"
                      fontFamily="Inter,sans-serif"
                      className="rosette-caption"
                    >
                      satisfaction
                    </text>
                    <text
                      x="32"
                      y="42"
                      textAnchor="middle"
                      fontSize="5"
                      fontWeight="700"
                      fill="#fff"
                      fontFamily="Inter,sans-serif"
                      className="rosette-caption"
                    >
                      guarantee
                    </text>
                  </svg>
                </span>
                <strong>Wyze satisfaction guarantee</strong>
              </div>
              <div className="returns-block">
                <strong>30-day hassle-free returns</strong>
                <span>If you&rsquo;re not totally in love with the product, we will refund you 100%.</span>
              </div>
            </div>

            <div className="finance-row">
              <span className="finance-pill">as low as ${totals.financeMonthly.toFixed(2)}/mo</span>
            </div>
            <div className="total-row">
              <span className="total-nums">
                {totals.compare > totals.actual && (
                  <span className="total-compare">{money(totals.compare)}</span>
                )}
                <span className="total-actual">{money(totals.actual)}</span>
              </span>
            </div>
            {totals.savings > 0.004 && (
              <p className="savings">
                Congrats! You&rsquo;re saving {money(totals.savings)} on your security bundle!
              </p>
            )}

            <button className="checkout-btn" type="button" onClick={onCheckout}>
              Checkout
            </button>
            {checkoutMsg && (
              <div className="confirm-msg checkout show" role="status">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <span>Thanks! This is a prototype checkout &mdash; no order was placed.</span>
              </div>
            )}
            <button className="save-link" type="button" onClick={onSave}>
              Save my system for later
            </button>
            {saveMsg && (
              <div className="confirm-msg saved show" role="status">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <span>
                  Your system has been saved for later. You can pick up right where you left off.
                </span>
              </div>
            )}
            {saveFailed && (
              <div className="confirm-msg error show" role="status">
                <span>
                  Couldn&rsquo;t save in this browser &mdash; storage may be blocked. Your system
                  is still here on this page.
                </span>
              </div>
            )}
          </div>
        </div>
      </section>
    </aside>
  )
}
