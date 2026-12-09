import { useMemo } from 'react'
import { hemicycleLayout } from '../../lib/hemicycleLayout'

const R = 192
const DOT = R * 0.044
const CY = R + DOT + 2

const STYLE = {
  for: 'fill-accent',
  abstain: 'fill-transparent stroke-muted',
  against: 'fill-signal',
}

// Yes seats fill from the left and No from the right; abstentions are hollow rings between them.
export default function VoteChart({ result }) {
  const seats = useMemo(() => hemicycleLayout({}), [])
  const kind = (i) => (i < result.for ? 'for' : i < result.for + result.abstain ? 'abstain' : 'against')
  const label = `${result.for} yes, ${result.against} no, ${result.abstain} abstaining`

  return (
    <svg viewBox={`0 0 400 ${CY + DOT}`} className="block w-full" role="img" aria-label={label}>
      {seats.map((s, i) => (
        <circle
          key={i}
          className={`seat ${STYLE[kind(i)]}`}
          cx={(200 + s.x * R).toFixed(1)}
          cy={(CY - s.y * R).toFixed(1)}
          r={kind(i) === 'abstain' ? DOT - 0.8 : DOT}
          strokeWidth={kind(i) === 'abstain' ? 1.6 : 0}
        />
      ))}
      <text x="200" y={CY - R * 0.05} textAnchor="middle" className="tabular fill-ink font-display font-black" fontSize={R * 0.2}>
        {result.for}–{result.against}
      </text>
    </svg>
  )
}
