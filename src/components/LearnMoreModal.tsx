import { useEffect, useRef } from 'react'
import { planById, productById, qtyKey, variantCount, type Plan, type Product } from '../data'
import { Illustration, ProductPhoto } from './Illustration'
import { PriceBlock } from './PriceBlock'
import { Stepper } from './Stepper'

export type ModalTarget =
  | { kind: 'product'; id: string }
  | { kind: 'plan'; id: string }
  | null

export interface LearnMoreModalProps {
  target: ModalTarget
  qty: Record<string, number>
  variantSel: Record<string, string>
  planId: string
  onQty: (id: string, next: number) => void
  onClose: () => void
}

export function LearnMoreModal({
  target,
  qty,
  variantSel,
  planId,
  onQty,
  onClose,
}: LearnMoreModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!target) return
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [target, onClose])

  if (!target) return null

  // Look each kind up separately so `product` / `plan` narrow without a cast.
  const product = target.kind === 'product' ? productById(target.id) : undefined
  const plan = target.kind === 'plan' ? planById(target.id) : undefined
  const item: Product | Plan | undefined = product ?? plan
  if (!item) return null
  const isPlan = target.kind === 'plan'
  // The modal stepper edits the selected variant's count, like the card's.
  const modalVariant =
    product && product.variants.length > 0
      ? (variantSel[product.id] ?? product.variants[0])
      : null

  return (
    <div
      className="modal-backdrop open"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div className="modal-head">
          <div className="modal-media">
            {isPlan || !product ? (
              <Illustration type="shield" />
            ) : (
              <ProductPhoto product={product} variant={variantSel[product.id]} />
            )}
          </div>
          <div className="modal-main">
            <h3 className="modal-title" id="modalTitle">
              {item.name}
            </h3>
            <p className="modal-desc">{item.desc}</p>
          </div>
          <button
            ref={closeRef}
            className="modal-close"
            type="button"
            aria-label="Close details"
            onClick={onClose}
          >
            &times;
          </button>
        </div>
        <p className="modal-more">{item.more}</p>
        <div className="modal-foot">
          <PriceBlock
            price={item.price}
            compare={item.compare}
            perMonth={isPlan}
            priceNote={product?.priceNote ?? ''}
            alignLeft
          />
          {product ? (
            <Stepper
              id={qtyKey(product.id, modalVariant)}
              label={product.name}
              qty={variantCount(qty, product, modalVariant)}
              onChange={onQty}
            />
          ) : (
            <span className="modal-plan-note">
              {planId === item.id
                ? 'This is your current plan.'
                : 'Select it in Step 2 to switch.'}
            </span>
          )}
          <button className="modal-done" type="button" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  )
}
