import { MAJORITY } from '../constants'

export const seatsOf = (partyIds, partyById) =>
  partyIds.reduce((sum, id) => sum + (partyById[id]?.seats ?? 0), 0)

// `excluded` maps party id -> number of its MKs who are not part of the deal
// (e.g. an MK who refused to sign); their seats are not counted.
export const excludedSeats = (partyIds, excluded = {}) =>
  partyIds.reduce((sum, id) => sum + (excluded[id] ?? 0), 0)

export function tally(partyIds, partyById, excluded = {}) {
  const total = seatsOf(partyIds, partyById) - excludedSeats(partyIds, excluded)
  return { total, reaches: total >= MAJORITY, short: Math.max(0, MAJORITY - total) }
}

export const blocTotal = (parties, bloc) =>
  parties.filter((p) => p.bloc === bloc).reduce((s, p) => s + p.seats, 0)
