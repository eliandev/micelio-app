// Sonido de "hongo cultivado" generado con la Web Audio API (sin archivos externos).

let ctx

function getCtx() {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  return ctx
}

/**
 * Desbloquea el audio. Conviene llamarlo dentro de un gesto del usuario
 * (ej. el click en "Plantar"), porque los navegadores bloquean el audio
 * hasta que hay interacción.
 */
export function unlockAudio() {
  const c = getCtx()
  if (c && c.state === 'suspended') c.resume()
}

/** Reproduce un pequeño arpegio cálido (mi–sol–do) al completar la sesión. */
export function playChime() {
  const c = getCtx()
  if (!c) return
  if (c.state === 'suspended') c.resume()
  const now = c.currentTime
  const notes = [659.25, 783.99, 1046.5]
  notes.forEach((freq, i) => {
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.type = 'sine'
    osc.frequency.value = freq
    const t = now + i * 0.12
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(0.16, t + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5)
    osc.connect(gain).connect(c.destination)
    osc.start(t)
    osc.stop(t + 0.55)
  })
}
