const btn = 'press size-11 rounded-full border border-line text-heading enabled:hover:border-accent disabled:opacity-40'

export default function Stepper({ label, value, max, onStep }) {
  return (
    <div role="group" aria-label={label}>
      <p className="text-label font-bold">{label}</p>
      <div className="mt-1 flex items-center gap-2">
        <button type="button" className={btn} disabled={value <= 0} onClick={() => onStep(-1)} aria-label={`${label}: one fewer`}>
          −
        </button>
        <output className="tabular min-w-7 text-center font-bold">{value}</output>
        <button type="button" className={btn} disabled={value >= max} onClick={() => onStep(1)} aria-label={`${label}: one more`}>
          +
        </button>
      </div>
    </div>
  )
}
