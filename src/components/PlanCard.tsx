import { type Plan } from '../data'
import { PriceBlock } from './ProductCard'

export function PlanCard({
  plan,
  selected,
  onSelect,
  onLearnMore,
}: {
  plan: Plan
  selected: boolean
  onSelect: (id: string) => void
  onLearnMore: (id: string) => void
}) {
  return (
    <button
      type="button"
      className={`plan-card${selected ? ' is-selected' : ''}`}
      role="radio"
      aria-checked={selected}
      aria-label={`Select plan ${plan.name}`}
      onClick={() => onSelect(plan.id)}
    >
      <span className="plan-radio" aria-hidden="true" />
      <span className="plan-main">
        <span className="plan-name">
          {plan.name}
          {plan.tag && <span className="plan-tag">{plan.tag}</span>}
        </span>
        <span className="plan-desc">{plan.desc}</span>{' '}
        <span
          className="learn-more"
          role="link"
          tabIndex={0}
          onClick={(e) => {
            e.stopPropagation()
            onLearnMore(plan.id)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              e.stopPropagation()
              onLearnMore(plan.id)
            }
          }}
        >
          Learn More
        </span>
      </span>
      <PriceBlock price={plan.price} compare={plan.compare} perMonth />
    </button>
  )
}
