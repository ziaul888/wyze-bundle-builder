export function Stepper({
  id,
  label,
  qty,
  onChange,
  small = false,
}: {
  id: string
  label: string
  qty: number
  onChange: (id: string, next: number) => void
  small?: boolean
}) {
  return (
    <div
      className={`stepper${small ? ' small' : ''}`}
      role="group"
      aria-label={`Quantity for ${label}`}
    >
      <button
        type="button"
        disabled={qty <= 0}
        onClick={() => onChange(id, qty - 1)}
        aria-label={`Decrease quantity of ${label}`}
      >
        &minus;
      </button>
      <span className="qty" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        onClick={() => onChange(id, qty + 1)}
        aria-label={`Increase quantity of ${label}`}
      >
        +
      </button>
    </div>
  )
}
