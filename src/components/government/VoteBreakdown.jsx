import { OUTCOMES, totals } from '../../lib/voteResult'
import { SEAT_ORDER } from '../../constants'
import { longDate } from '../../lib/format'
import SourceLinks from '../common/SourceLinks'
import { KeyMark } from './SeatMark'

const GROUPS = [
  { title: 'Voted yes', test: (r) => r.for > 0 && r.against === 0 },
  { title: 'Split', test: (r) => r.for > 0 && r.against > 0 },
  { title: 'Voted no', test: (r) => r.for === 0 && r.against > 0 },
  { title: 'Abstained', test: (r) => r.for === 0 && r.against === 0 },
]

function PartyRow({ party, row, named }) {
  const marks = OUTCOMES.flatMap(({ id }) => Array(row[id]).fill(id))
  const summary = OUTCOMES.filter((o) => row[o.id]).map((o) => `${row[o.id]} ${o.label.toLowerCase()}`).join(' · ')
  return (
    <li className="border-b border-line py-3">
      <p className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 font-bold">
          <span aria-hidden="true" className="size-3 rounded-full ring-1 ring-line" style={{ background: party.color }} />
          {party.name.replace(/\s*\(.*\)$/, '')}
        </span>
        <span className="tabular text-meta text-muted">{summary}</span>
      </p>
      <div className="mt-2 flex flex-wrap gap-1" aria-hidden="true">
        {marks.map((id, i) => (
          <KeyMark key={i} kind={id === 'against' ? 'rebel' : id} />
        ))}
      </div>
      {named.map((n) => (
        <p key={n.name} className="mt-1.5 text-label">
          <span className="font-bold">
            {n.name}: {n.vote === 'against' ? 'no' : n.vote}.
          </span>{' '}
          <span className="text-muted">{n.note}</span>
        </p>
      ))}
    </li>
  )
}

export default function VoteBreakdown({ data }) {
  const { voteResult, partyById } = data
  const t = totals(voteResult)
  return (
    <section aria-labelledby="vote-result" className="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <h2 id="vote-result" className="font-display text-title font-bold">How the vote went</h2>
      <p className="mt-1 text-muted">
        {longDate(voteResult.date)}. A government needs more yes than no votes, not 61.
      </p>
      <ul className="mt-4 grid grid-cols-4 gap-2 text-center">
        {OUTCOMES.map((o) => (
          <li key={o.id} className="rounded-card bg-surface px-1 py-3">
            <span className="tabular block font-display text-figure font-black">{t[o.id]}</span>
            <span className="mt-1 flex items-center justify-center gap-1 text-label">
              <KeyMark kind={o.id === 'against' ? 'rebel' : o.id} />
              {o.label}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid gap-x-8 md:grid-cols-2 md:items-start">
        {GROUPS.map((g) => {
          const ids = SEAT_ORDER.filter((id) => voteResult.parties[id] && g.test(voteResult.parties[id]))
          if (!ids.length) return null
          return (
            <div key={g.title} className="mb-4">
              <h3 className="font-display text-heading font-bold">{g.title}</h3>
              <ul>
                {ids.map((id) => (
                  <PartyRow key={id} party={partyById[id]} row={voteResult.parties[id]} named={voteResult.named.filter((n) => n.partyId === id)} />
                ))}
              </ul>
            </div>
          )
        })}
      </div>
      <p className="mb-1 text-label text-muted">{voteResult.note}</p>
      <SourceLinks sources={voteResult.sources} />
    </section>
  )
}
