import { VOTES } from '../../lib/vote'
import Stepper from './Stepper'

export default function VoteRow({ group, counts, onChoose, onMove }) {
  return (
    <fieldset className="min-w-0 rounded-card border border-line bg-panel p-3">
      <legend className="sr-only">{group.label}</legend>
      <p className="flex justify-between gap-3 font-bold">
        <span>{group.label}</span>
        <span className="tabular text-muted">{group.seats}</span>
      </p>
      <p className="text-label text-muted">{group.detail}</p>
      {group.split ? (
        <div className="mt-2 grid grid-cols-2 gap-3">
          {VOTES.filter((v) => v.id !== group.expected).map((v) => (
            <Stepper
              key={v.id}
              label={`${v.label === 'Abstain' ? 'Abstain or absent' : `Vote ${v.label.toLowerCase()}`}`}
              value={counts[v.id]}
              max={counts[v.id] + counts[group.expected]}
              onStep={(step) => onMove(group, v.id, step)}
            />
          ))}
        </div>
      ) : (
        <div className="mt-2 grid grid-cols-3 gap-2">
          {VOTES.map((v) => {
            const on = counts[v.id] === group.seats
            return (
              <button
                key={v.id}
                type="button"
                aria-pressed={on}
                onClick={() => onChoose(group, v.id)}
                className={`press min-h-11 rounded-full border text-meta ${
                  on ? 'border-accent bg-surface font-bold ring-2 ring-accent ring-inset' : 'border-line bg-bg hover:border-accent'
                }`}
              >
                {v.label}
              </button>
            )
          })}
        </div>
      )}
    </fieldset>
  )
}
