// One seat, drawn so the vote reads by shape as well as colour. Used in the charts and their keys.
export default function SeatMark({ kind, cx, cy, r, color }) {
  if (kind === 'rebel') {
    const k = r * 0.48
    return (
      <g>
        <circle cx={cx} cy={cy} r={r} className="fill-signal" />
        <path d={`M${cx - k} ${cy - k}l${2 * k} ${2 * k}m0 ${-2 * k}l${-2 * k} ${2 * k}`} className="stroke-panel" strokeWidth={r * 0.34} strokeLinecap="round" />
      </g>
    )
  }
  if (kind === 'outside') return <circle cx={cx} cy={cy} r={r - 1.1} fill={color} fillOpacity="0.2" stroke={color} strokeWidth="2.2" />
  if (kind === 'abstain') return <circle cx={cx} cy={cy} r={r - 0.9} className="fill-transparent stroke-muted" strokeWidth="1.8" />
  if (kind === 'absent') return <circle cx={cx} cy={cy} r={r - 0.9} className="fill-transparent stroke-muted" strokeWidth="1.8" strokeDasharray="2.6 2.2" />
  if (kind === 'for') return <circle cx={cx} cy={cy} r={r} className="fill-accent" />
  return <circle cx={cx} cy={cy} r={r} fill={color} fillOpacity={kind === 'faint' ? 0.16 : 1} />
}

export function KeyMark({ kind, color }) {
  return (
    <svg viewBox="0 0 20 20" className="size-4 shrink-0" aria-hidden="true">
      <SeatMark kind={kind} cx={10} cy={10} r={9} color={color} />
    </svg>
  )
}
