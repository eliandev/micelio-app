import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Timer de enfoque SIN drift.
 *
 * En vez de decrementar un contador (que se acelera o atrasa con los re-renders
 * y los `setInterval` apilados), calcula el tiempo consumido con timestamps
 * reales. Así siempre muestra el tiempo correcto aunque el componente se
 * re-renderice muchas veces.
 *
 * `speed` habilita un modo turbo para QA/demo (?turbo=60) sin cambiar la lógica:
 * con speed=60, cada segundo real consume 60 s del timer.
 *
 * Estados: idle → running → (paused ↔ running) → completed | abandoned
 */
export function useTimer({ durationMs, speed = 1, onComplete }) {
  const [status, setStatus] = useState('idle')
  const [remainingMs, setRemainingMs] = useState(durationMs)

  const statusRef = useRef('idle')
  const intervalRef = useRef(null)
  const startedAtRef = useRef(0) // timestamp real en que arrancó el segmento actual
  const consumedRef = useRef(0) // ms (ya escalados por speed) de segmentos previos
  const durationRef = useRef(durationMs)
  const speedRef = useRef(speed)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])
  useEffect(() => {
    speedRef.current = speed
  }, [speed])

  const setStatusSafe = useCallback((s) => {
    statusRef.current = s
    setStatus(s)
  }, [])

  const clearTick = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  const tick = useCallback(() => {
    const elapsed =
      consumedRef.current + (Date.now() - startedAtRef.current) * speedRef.current
    const rem = durationRef.current - elapsed
    if (rem <= 0) {
      clearTick()
      consumedRef.current = durationRef.current
      setRemainingMs(0)
      setStatusSafe('completed')
      onCompleteRef.current?.()
    } else {
      setRemainingMs(rem)
    }
  }, [setStatusSafe])

  const start = useCallback(() => {
    if (statusRef.current === 'running') return
    // Si venís de completar/marchitar, arranca una sesión nueva desde cero.
    if (statusRef.current === 'completed' || statusRef.current === 'abandoned') {
      consumedRef.current = 0
      setRemainingMs(durationRef.current)
    }
    startedAtRef.current = Date.now()
    clearTick()
    intervalRef.current = setInterval(tick, 200)
    setStatusSafe('running')
  }, [tick, setStatusSafe])

  const pause = useCallback(() => {
    if (statusRef.current !== 'running') return
    consumedRef.current += (Date.now() - startedAtRef.current) * speedRef.current
    clearTick()
    setRemainingMs(Math.max(0, durationRef.current - consumedRef.current))
    setStatusSafe('paused')
  }, [setStatusSafe])

  const reset = useCallback(() => {
    clearTick()
    consumedRef.current = 0
    startedAtRef.current = 0
    setRemainingMs(durationRef.current)
    setStatusSafe('idle')
  }, [setStatusSafe])

  const abandon = useCallback(() => {
    if (statusRef.current !== 'running' && statusRef.current !== 'paused') return
    // Congela el progreso alcanzado para poder dibujar el hongo marchito.
    if (statusRef.current === 'running') {
      consumedRef.current += (Date.now() - startedAtRef.current) * speedRef.current
    }
    clearTick()
    setRemainingMs(Math.max(0, durationRef.current - consumedRef.current))
    setStatusSafe('abandoned')
  }, [setStatusSafe])

  // Cambiar de preset/duración sólo cuando no hay una sesión en curso.
  useEffect(() => {
    durationRef.current = durationMs
    const s = statusRef.current
    if (s === 'idle' || s === 'completed' || s === 'abandoned') {
      consumedRef.current = 0
      startedAtRef.current = 0
      setRemainingMs(durationMs)
      setStatusSafe('idle')
    }
  }, [durationMs, setStatusSafe])

  // Limpieza del intervalo al desmontar.
  useEffect(() => clearTick, [])

  const progress = Math.min(1, Math.max(0, 1 - remainingMs / durationRef.current))

  return { status, remainingMs, progress, start, pause, reset, abandon }
}
