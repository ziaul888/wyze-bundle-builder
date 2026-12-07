import { money, productTotal, qtyKey, variantCount, type Product } from '../data'
import { ProductPhoto, VariantThumb } from './Illustration'
import { Stepper } from './Stepper'

export function PriceBlock({
  price,
  compare,
  perMonth = false,
  priceNote = '',
  alignLeft = false,
}: {
  price: number
  compare: number | null
  perMonth?: boolean
  priceNote?: string
  alignLeft?: boolean
}) {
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

export function ProductCard({
  product,
  qty,
  variant,
  onQty,
  onVariant,
  onLearnMore,
}: {
  product: Product
  /** Quantities per (product, variant) line — the whole record, so the card
   * can show each variant's own count and the stepper can bind to the
   * currently selected variant. */
  qty: Record<string, number>
  variant: string
  onQty: (key: string, next: number) => void
  onVariant: (id: string, value: string) => void
  onLearnMore: (id: string) => void
}) {
  const hasVariants = product.variants.length > 0
  const selectedVariant = hasVariants ? variant : null
  // The stepper shows and edits the selected variant's count only.
  const selectedCount = variantCount(qty, product, selectedVariant)
  const hasQty = productTotal(qty, product) > 0
  const lineKey = qtyKey(product.id, selectedVariant)
  return (
    <article className={`card${hasQty ? ' is-selected' : ''}`}>
      <div className="card-top">
        <div className="card-media">
          {product.badge && <span className="badge">{product.badge}</span>}
          <ProductPhoto product={product} variant={variant} />
        </div>
        <div className="card-info">
          <h3 className="card-title">{product.name}</h3>
          <p className="card-desc">
            {product.desc}{' '}
            <button type="button" className="learn-more" onClick={() => onLearnMore(product.id)}>
              Learn More
            </button>
          </p>
          {product.variants.length > 0 && (
            <div className="variants" role="group" aria-label={`Colour for ${product.name}`}>
              {product.variants.map((v) => (
                <button
                  key={v}
                  type="button"
                  className="variant-btn"
                  aria-pressed={
                    variantCount(qty, product, v) > 0 ||
                    (productTotal(qty, product) === 0 && v === variant)
                  }
                  onClick={() => onVariant(product.id, v)}
                >
                  <span className="variant-thumb">
                    <VariantThumb product={product} variant={v} />
                  </span>
                  {v}
                </button>
              ))}
            </div>
          )}
          <div className="card-foot">
            <Stepper id={lineKey} label={product.name} qty={selectedCount} onChange={onQty} />
            <PriceBlock
              price={product.price}
              compare={product.compare}
              priceNote={product.priceNote}
            />
          </div>
        </div>
      </div>
    </article>
  )
}
