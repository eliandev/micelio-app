// Utilidades de fecha en horario LOCAL, para que "hoy" y la racha coincidan
// con el reloj del usuario (no UTC).

/** Devuelve la fecha como clave de día local: "YYYY-MM-DD". */
export function dayKey(date = new Date()) {
  const d = new Date(date)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

/** Suma (o resta, con n negativo) días a una fecha y devuelve una nueva Date. */
export function addDays(date, n) {
  const d = new Date(date)
  d.setDate(d.getDate() + n)
  return d
}

/** Formatea milisegundos a "mm:ss" (o "h:mm:ss" si supera la hora). */
export function formatClock(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  const mm = String(m).padStart(2, '0')
  const ss = String(s).padStart(2, '0')
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`
}
