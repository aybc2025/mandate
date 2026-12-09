import VoteChart from './VoteChart'

export default function VoteSummary({ result, changed, onReset }) {
  return (
    <div className="sticky top-0 z-10 -mx-4 border-b border-line bg-bg px-4 pb-3 pt-2 md:top-20 md:mx-0 md:rounded-card md:border md:p-4">
      <VoteChart result={result} />
      <div aria-live="polite" className="text-center">
        <p className={`text-heading font-bold ${result.passes ? 'text-reach' : 'text-signal'}`}>
          {result.passes ? 'Government approved' : 'Government not approved'}
        </p>
        <p className="tabular text-meta">
          <span className="font-bold text-accent">● Yes {result.for}</span>
          <span className="mx-3 text-muted">○ Abstain {result.abstain}</span>
          <span className="font-bold text-signal">● No {result.against}</span>
        </p>
      </div>
      {changed && (
        <p className="text-center">
          <button type="button" onClick={onReset} className="min-h-11 text-meta font-bold text-accent underline">
            Back to reported positions
          </button>
        </p>
      )}
    </div>
  )
}
