import { useMemo, useState } from 'react'
import { count, setAll, shift, startingVotes } from '../lib/vote'

// The visitor's scenario. Resets to the reported positions whenever the data changes.
export function useVoteSimulator(groups) {
  const start = useMemo(() => startingVotes(groups), [groups])
  const [edit, setEdit] = useState({ start, votes: start })
  const votes = edit.start === start ? edit.votes : start
  const update = (next) => setEdit({ start, votes: next })

  return {
    votes,
    result: count(votes),
    changed: JSON.stringify(votes) !== JSON.stringify(start),
    choose: (group, vote) => update(setAll(votes, group, vote)),
    move: (group, vote, step) => update(shift(votes, group, vote, step)),
    reset: () => update(start),
  }
}
