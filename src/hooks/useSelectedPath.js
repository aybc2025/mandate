import { useCallback, useMemo, useState } from 'react'
import { tally } from '../lib/seatMath'
import { dealTiers, notSignedTotal } from '../lib/deals'
import { MAJORITY, STORAGE_CUSTOM } from '../constants'

export const SIGNED_ID = 'signed'
export const CUSTOM_ID = 'custom'

function loadCustom(validIds) {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_CUSTOM) ?? '[]')
    return Array.isArray(raw) ? raw.filter((id) => validIds.has(id)) : []
  } catch {
    return []
  }
}

// Paths to 61: the "signed so far" set plus each scenario, with computed totals,
// plus a user-built coalition (kept in this browser only).
export function useSelectedPath(data) {
  const [selectedId, setSelectedId] = useState(SIGNED_ID)
  const [customIds, setCustomIds] = useState(() => loadCustom(new Set(data.parties.map((p) => p.id))))

  const saveCustom = useCallback((ids) => {
    setCustomIds(ids)
    try {
      localStorage.setItem(STORAGE_CUSTOM, JSON.stringify(ids))
    } catch {
      /* storage unavailable: the choice just isn't remembered */
    }
  }, [])

  const toggleParty = useCallback(
    (id) => {
      saveCustom(customIds.includes(id) ? customIds.filter((x) => x !== id) : [...customIds, id])
      setSelectedId(CUSTOM_ID)
    },
    [customIds, saveCustom],
  )

  const paths = useMemo(() => {
    const signed = {
      id: SIGNED_ID,
      name: 'Signed or agreed so far',
      parties: data.signed,
      tentative: dealTiers(data).agreed,
      note: `Parties that have signed, or agreed to sign, a coalition deal with ${data.mandate.holder}. Ringed seats have agreed to sign but not yet signed.`,
    }
    const paths = [signed, ...data.scenarios].map((p) => ({ ...p, ...tally(p.parties, data.partyById) }))
    // MKs of a signed party who did not sign don't count toward the signed total.
    const missing = notSignedTotal(data)
    if (missing > 0) {
      const total = paths[0].total - missing
      Object.assign(paths[0], {
        total,
        reaches: total >= MAJORITY,
        short: Math.max(0, MAJORITY - total),
        notSigned: data.notSigned,
        note: `${signed.note} ${missing} MK${missing === 1 ? '' : 's'} of those parties did not sign and are not counted.`,
      })
    }
    return paths
  }, [data])

  const custom = useMemo(
    () => ({ id: CUSTOM_ID, name: 'Your coalition', parties: customIds, ...tally(customIds, data.partyById) }),
    [customIds, data],
  )

  const selected = selectedId === CUSTOM_ID ? custom : (paths.find((p) => p.id === selectedId) ?? paths[0])

  return {
    paths,
    selected,
    select: setSelectedId,
    custom,
    toggleParty,
    clearCustom: () => saveCustom([]),
    // Copy a ready-made path into the builder so it can be tweaked.
    startFrom: (parties) => {
      saveCustom([...parties])
      setSelectedId(CUSTOM_ID)
    },
  }
}
