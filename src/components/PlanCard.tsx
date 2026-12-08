import { type Plan } from '../data'
import { PriceBlock } from './PriceBlock'

export interface PlanCardProps {
  plan: Plan
  selected: boolean
  onSelect: (id: string) => void
  onLearnMore: (id: string) => void
}

/**
 * One plan row. The whole row is a radio option; "Learn More" is a real
 * button inside it (a button may not contain another interactive element,
 * so the row itself is a div with role="radio", not a <button>).
 */
export function PlanCard({ plan, selected, onSelect, onLearnMore }: PlanCardProps) {
  return (
    <div
      className={`plan-card${selected ? ' is-selected' : ''}`}
      role="radio"
      aria-checked={selected}
      aria-label={`Select plan ${plan.name}`}
      tabIndex={0}
      onClick={() => onSelect(plan.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(plan.id)
        }
      }}
    >
      <span className="plan-radio" aria-hidden="true" />
      <span className="plan-main">
        <span className="plan-name">
          {plan.name}
          {plan.tag && <span className="plan-tag">{plan.tag}</span>}
        </span>
        <span className="plan-desc">{plan.desc}</span>{' '}
        <button
          type="button"
          className="learn-more"
          onClick={(e) => {
            e.stopPropagation()
            onLearnMore(plan.id)
          }}
        >
          Learn More
        </button>
      </span>
      <PriceBlock price={plan.price} compare={plan.compare} perMonth />
    </div>
  )
}
