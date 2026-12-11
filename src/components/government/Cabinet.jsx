import { longDate } from '../../lib/format'
import SourceLinks from '../common/SourceLinks'

function Person({ person, party }) {
  return (
    <li className="border-b border-line py-2.5">
      <p className="text-meta font-bold">{person.role}</p>
      <p className="flex items-center gap-2 text-meta">
        {party && <span aria-hidden="true" className="size-3 shrink-0 rounded-full ring-1 ring-line" style={{ background: party.color }} />}
        <span>
          {person.name}
          {party && <span className="text-muted"> · {person.faction ?? party.name.replace(/\s*\(.*\)$/, '')}</span>}
        </span>
      </p>
    </li>
  )
}

function Group({ title, people, partyById }) {
  if (!people?.length) return null
  return (
    <div className="mt-6">
      <h3 className="font-display text-heading font-bold">{title}</h3>
      <ul className="mt-1 grid gap-x-8 md:grid-cols-2">
        {people.map((p) => (
          <Person key={`${p.name}-${p.role}`} person={p} party={partyById?.[p.partyId]} />
        ))}
      </ul>
    </div>
  )
}

export default function Cabinet({ cabinet, partyById }) {
  return (
    <section aria-labelledby="cabinet" className="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <h2 id="cabinet" className="font-display text-title font-bold">The Prime Minister’s Office and ministers</h2>
      <p className="mt-1 text-muted">
        {cabinet.ministers.length} ministers including the prime minister, as of {longDate(cabinet.asOf)}.
      </p>
      <Group title="Prime Minister’s Office" people={cabinet.office} />
      <Group title="Ministers" people={cabinet.ministers} partyById={partyById} />
      <Group title="Deputy ministers" people={cabinet.deputies} partyById={partyById} />
      <p className="mb-1 mt-4 text-label text-muted">{cabinet.note}</p>
      <SourceLinks sources={cabinet.sources} />
    </section>
  )
}
