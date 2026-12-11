import { SEAT_ORDER } from '../constants'

export const OUTCOMES = [
  { id: 'for', label: 'Yes' },
  { id: 'against', label: 'No' },
  { id: 'abstain', label: 'Abstained' },
  { id: 'absent', label: 'Absent' },
]

export const totals = (result) =>
  Object.fromEntries(OUTCOMES.map(({ id }) => [id, Object.values(result.parties).reduce((s, row) => s + row[id], 0)]))

// Splits the yes and no votes by whether the party is in the coalition.
export function coalitionBreakdown(result, coalition) {
  const inside = new Set(coalition)
  const sum = (ids, key) => ids.reduce((s, id) => s + (result.parties[id]?.[key] ?? 0), 0)
  const outside = SEAT_ORDER.filter((id) => !inside.has(id) && result.parties[id]?.for > 0)
  return {
    seats: coalition.reduce((s, id) => s + OUTCOMES.reduce((t, o) => t + result.parties[id][o.id], 0), 0),
    yes: sum(coalition, 'for'),
    no: sum(coalition, 'against'),
    outsideYes: sum(outside, 'for'),
    outside,
  }
}
