import { money } from '../data'

export interface PriceBlockProps {
  /** Sale price per unit. */
  price: number
  /** Compare-at price per unit, or null when there is none. */
  compare: number | null
  /** Append "/mo" (plans). */
  perMonth?: boolean
  /** Small note under the price, e.g. "each". */
  priceNote?: string
  /** Left-align instead of the default right-align. */
  alignLeft?: boolean
}

/**
 * A struck-through compare price above the current price (FREE when the
 * price is 0 and a compare price exists). Shared by the product cards,
 * the plan cards and the Learn More modal.
 */
export function PriceBlock({
  price,
  compare,
  perMonth = false,
  priceNote = '',
  alignLeft = false,
}: PriceBlockProps) {
  const suffix = perMonth ? '/mo' : ''
  return (
    <div className="price-block" style={alignLeft ? { textAlign: 'left' } : undefined}>
      {compare != null && (
        <span className="price-compare">
          {money(compare)}
          {suffix}
        </span>
      )}
      {price === 0 && compare != null ? (
        <span className="price-actual free">FREE</span>
      ) : (
        <span className="price-actual">
          {money(price)}
          {suffix}
        </span>
      )}
      {priceNote && <span className="price-note">{priceNote}</span>}
    </div>
  )
}
