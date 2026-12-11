import { useMemo } from 'react'
import { hemicycleLayout } from '../../lib/hemicycleLayout'
import { coalitionBreakdown } from '../../lib/voteResult'
import { SEAT_ORDER } from '../../constants'
import SeatMark, { KeyMark } from './SeatMark'

const R = 192
const DOT = R * 0.044
const CY = R + DOT + 2
const short = (name) => name.replace(/\s*\(.*\)$/, '')

// Hero chart once the vote is held: who in the coalition actually backed it.
export default function CoalitionChart({ data }) {
  const { partyById, voteResult, signed } = data
  const seats = useMemo(() => hemicycleLayout(partyById), [partyById])
  const b = coalitionBreakdown(voteResult, signed)
  const inside = new Set(signed)

  // Within each party's wedge the dissenting seats come last.
  const seen = {}
  const kinds = seats.map(({ partyId }) => {
    const i = (seen[partyId] = (seen[partyId] ?? -1) + 1)
    const row = voteResult.parties[partyId]
    if (inside.has(partyId)) return i >= partyById[partyId].seats - row.against ? 'rebel' : 'coalition'
    return i < row.for ? 'outside' : 'faint'
  })

  const total = b.yes + b.outsideYes
  const members = SEAT_ORDER.filter((id) => inside.has(id) || b.outside.includes(id))
  const outsideNames = b.outside.map((id) => partyById[id].name).join(', ')
  const label = `${total} voted for the government. Coalition: ${b.seats} seats, ${b.yes} voted yes and ${b.no} voted no. ${b.outsideYes} yes votes from ${outsideNames}, outside the coalition.`

  return (
    <figure className="m-0 text-ink">
      <svg viewBox={`0 0 400 ${CY + 2}`} className="block w-full" role="img" aria-label={label}>
        {seats.map((s, i) => (
          <SeatMark key={i} kind={kinds[i]} cx={+(200 + s.x * R).toFixed(1)} cy={+(CY - s.y * R).toFixed(1)} r={DOT} color={partyById[s.partyId]?.color} />
        ))}
        <text x="200" y={CY - R * 0.08} textAnchor="middle" className="tabular fill-ink font-display font-black" fontSize={R * 0.27}>
          {total}
        </text>
      </svg>
      <figcaption className="mt-2 text-center text-meta font-bold">
        {total} voted yes: {b.yes} from the coalition + {b.outsideYes} from {outsideNames}
        <span className="block text-signal">
          {b.no} of the coalition’s {b.seats} MKs voted no
        </span>
      </figcaption>
      <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-label">
        <li className="flex items-center gap-1.5"><KeyMark kind="coalition" color="currentColor" />Coalition, yes</li>
        <li className="flex items-center gap-1.5"><KeyMark kind="rebel" />Coalition, voted no</li>
        <li className="flex items-center gap-1.5"><KeyMark kind="outside" color="currentColor" />Outside support</li>
      </ul>
      <ul className="mt-3 border-t border-line text-meta">
        {members.map((id) => {
          const p = partyById[id]
          const no = voteResult.named.filter((n) => n.partyId === id && n.vote === 'against')
          return (
            <li key={id} className="flex gap-2 border-b border-line py-2">
              <span className="mt-0.5"><KeyMark kind={inside.has(id) ? 'coalition' : 'outside'} color={p.color} /></span>
              <span className="min-w-0 flex-1">
                <span className="font-bold">{short(p.name)}</span>
                {!inside.has(id) && <span className="text-muted"> (outside)</span>}
                {no.length > 0 && <span className="block text-label text-signal">No: {no.map((n) => n.name).join(', ')}</span>}
              </span>
              <span className="tabular whitespace-nowrap">
                {voteResult.parties[id].for} of {p.seats} yes
              </span>
            </li>
          )
        })}
      </ul>
    </figure>
  )
}
