export const VOTES = [
  { id: 'for', label: 'Yes' },
  { id: 'abstain', label: 'Abstain' },
  { id: 'against', label: 'No' },
]

export const isPending = (data) =>
  Boolean(data.confidenceVote) && !['government-formed', 'elections-called'].includes(data.phase)

const allAs = (seats, vote) => ({ for: 0, abstain: 0, against: 0, [vote]: seats })

export const startingVotes = (groups) => Object.fromEntries(groups.map((g) => [g.id, allAs(g.seats, g.expected)]))

export const setAll = (votes, group, vote) => ({ ...votes, [group.id]: allAs(group.seats, vote) })

// Move one member of a split group between its expected vote and another one.
export function shift(votes, group, vote, step) {
  const c = { ...votes[group.id] }
  if (c[vote] + step < 0 || c[group.expected] - step < 0) return votes
  c[vote] += step
  c[group.expected] -= step
  return { ...votes, [group.id]: c }
}

// A government is approved with more yes than no votes; abstentions don't count.
export function count(votes) {
  const t = { for: 0, abstain: 0, against: 0 }
  Object.values(votes).forEach((c) => VOTES.forEach(({ id }) => (t[id] += c[id])))
  return { ...t, passes: t.for > t.against }
}
