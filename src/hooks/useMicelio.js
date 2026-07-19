import { useCallback, useEffect, useMemo, useState } from 'react'
import { loadMicelio, saveMicelio } from '../lib/storage.js'
import { dayKey, addDays } from '../lib/date.js'

/**
 * Estado del micelio: la lista de hongos completados, persistida en localStorage,
 * más los contadores derivados (hoy, total, racha).
 */
export function useMicelio() {
  const [mushrooms, setMushrooms] = useState(() => loadMicelio().mushrooms)

  // Persistir en cada cambio (así sobrevive a recargas).
  useEffect(() => {
    saveMicelio({ mushrooms })
  }, [mushrooms])

  /** Agrega un hongo al micelio (se llama al COMPLETAR una sesión). */
  const addMushroom = useCallback(({ durationMin, variety }) => {
    setMushrooms((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        ts: new Date().toISOString(),
        durationMin,
        variety,
      },
    ])
  }, [])

  /** Vacía el micelio (para empezar de nuevo). */
  const clearMicelio = useCallback(() => setMushrooms([]), [])

  const total = mushrooms.length

  const today = useMemo(() => {
    const k = dayKey()
    return mushrooms.filter((m) => dayKey(m.ts) === k).length
  }, [mushrooms])

  const streak = useMemo(() => currentStreak(mushrooms), [mushrooms])

  return { mushrooms, addMushroom, clearMicelio, total, today, streak }
}

/**
 * Racha = días consecutivos con al menos 1 sesión, contando hacia atrás desde hoy.
 * Con un día de gracia: si hoy todavía no completaste ninguna, la racha se mide
 * desde ayer (no se rompe hasta que pasás un día entero sin enfocarte).
 */
export function currentStreak(mushrooms) {
  if (!mushrooms.length) return 0
  const days = new Set(mushrooms.map((m) => dayKey(m.ts)))
  let cursor = new Date()
  if (!days.has(dayKey(cursor))) cursor = addDays(cursor, -1)
  let streak = 0
  while (days.has(dayKey(cursor))) {
    streak += 1
    cursor = addDays(cursor, -1)
  }
  return streak
}
