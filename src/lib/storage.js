// Persistencia del micelio en localStorage. Sin backend: todo vive en el navegador.

import { SPECIES, LEGACY_VARIETIES } from './species.js'

const KEY = 'micelio.v1'
const VALID_IDS = new Set(SPECIES.map((s) => s.id))

/** Normaliza el id de especie de un hongo guardado (migra datos de la v1). */
function normalizeVariety(v) {
  if (VALID_IDS.has(v)) return v
  return LEGACY_VARIETIES[v] || 'amanita'
}

/** Carga el micelio guardado. Tolerante a datos corruptos, ausentes o viejos. */
export function loadMicelio() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { mushrooms: [] }
    const data = JSON.parse(raw)
    if (!data || !Array.isArray(data.mushrooms)) return { mushrooms: [] }
    return {
      mushrooms: data.mushrooms.map((m) => ({ ...m, variety: normalizeVariety(m.variety) })),
    }
  } catch {
    return { mushrooms: [] }
  }
}

/** Guarda el micelio. Si localStorage está lleno o bloqueado, no rompe la sesión. */
export function saveMicelio(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data))
  } catch {
    /* modo incógnito / almacenamiento lleno: seguimos sin persistir */
  }
}

/** Lee una preferencia booleana simple (ej. silencio). */
export function loadPref(name, fallback = false) {
  try {
    const v = localStorage.getItem(`micelio.pref.${name}`)
    return v === null ? fallback : v === '1'
  } catch {
    return fallback
  }
}

/** Guarda una preferencia booleana simple. */
export function savePref(name, value) {
  try {
    localStorage.setItem(`micelio.pref.${name}`, value ? '1' : '0')
  } catch {
    /* ignorar */
  }
}

/** Lee una preferencia de texto (ej. especie seleccionada). */
export function loadStrPref(name, fallback = '') {
  try {
    const v = localStorage.getItem(`micelio.pref.${name}`)
    return v === null ? fallback : v
  } catch {
    return fallback
  }
}

/** Guarda una preferencia de texto. */
export function saveStrPref(name, value) {
  try {
    localStorage.setItem(`micelio.pref.${name}`, String(value))
  } catch {
    /* ignorar */
  }
}
