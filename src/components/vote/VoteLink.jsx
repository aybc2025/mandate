import { Link } from 'react-router-dom'
import { isPending } from '../../lib/vote'
import { longDate } from '../../lib/format'

export default function VoteLink({ data, flush = false }) {
  if (!isPending(data)) return null
  return (
    <div className={flush ? 'mb-5' : 'mx-auto max-w-6xl px-4 pt-6 md:px-8'}>
      <Link to="/vote" className="press block rounded-card border border-accent bg-surface p-4">
        <span className="block font-bold text-accent">Try the confidence vote simulator →</span>
        <span className="block text-meta text-muted">Vote set for {longDate(data.confidenceVote.date)}. Change who votes how.</span>
      </Link>
    </div>
  )
}
