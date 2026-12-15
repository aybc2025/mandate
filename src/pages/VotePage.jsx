import { useOutletContext } from 'react-router-dom'
import { useVoteSimulator } from '../hooks/useVoteSimulator'
import { isPending } from '../lib/vote'
import { longDate } from '../lib/format'
import SourceLinks from '../components/common/SourceLinks'
import VoteRow from '../components/vote/VoteRow'
import VoteSummary from '../components/vote/VoteSummary'
import VoteBreakdown from '../components/government/VoteBreakdown'

function Simulator({ vote }) {
  const { votes, result, changed, choose, move, reset } = useVoteSimulator(vote.groups)

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-10">
      <h1 className="font-display text-title font-bold">Confidence vote simulator</h1>
      <p className="mt-1 text-muted">
        Knesset vote set for {longDate(vote.date)}. A government needs more yes than no votes, not 61. Abstentions don’t count.
      </p>
      <div className="mt-5 grid gap-6 md:grid-cols-2 md:items-start">
        <VoteSummary result={result} changed={changed} onReset={reset} />
        <div className="grid gap-3">
          {vote.groups.map((g) => (
            <VoteRow key={g.id} group={g} counts={votes[g.id]} onChoose={choose} onMove={move} />
          ))}
          <p className="text-label text-muted">{vote.note}</p>
          <SourceLinks sources={vote.sources} />
        </div>
      </div>
    </div>
  )
}

export default function VotePage() {
  const data = useOutletContext()
  if (isPending(data)) return <Simulator vote={data.confidenceVote} />
  if (data.voteResult) return <VoteBreakdown data={data} />
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-10">
      <h1 className="font-display text-title font-bold">Confidence vote</h1>
      <p className="mt-1 text-muted">No confidence vote has been scheduled yet.</p>
    </div>
  )
}
