import { useCallback, useEffect, useState } from 'react'
import './App.css'

import { useTimer } from './hooks/useTimer.js'
import { useMicelio } from './hooks/useMicelio.js'
import { SPECIES, getSpecies } from './lib/species.js'
import { unlockAudio, playChime } from './lib/sound.js'
import { loadPref, savePref, loadStrPref, saveStrPref } from './lib/storage.js'

import Timer from './components/Timer.jsx'
import Stats from './components/Stats.jsx'
import MicelioGrid from './components/MicelioGrid.jsx'
import Guide from './components/Guide.jsx'
import ShareButton from './components/ShareButton.jsx'
import SpeciesPicker from './components/SpeciesPicker.jsx'
import SpeciesArt from './components/SpeciesArt.jsx'

const PRESETS = [
  { key: 'focus', label: 'Enfoque', min: 25 },
  { key: 'short', label: 'Pausa', min: 5 },
]

// Modo turbo para QA/demo: agregá ?turbo=60 a la URL y el timer corre 60× más
// rápido (una sesión de 25 min termina en 25 s). No afecta el uso normal.
function readSpeed() {
  try {
    const t = parseInt(new URLSearchParams(window.location.search).get('turbo'), 10)
    if (Number.isFinite(t) && t > 1) return Math.min(600, t)
  } catch {
    /* sin window / sin params */
  }
  return 1
}
const SPEED = readSpeed()

export default function App() {
  const { mushrooms, addMushroom, clearMicelio, total, today, streak } = useMicelio()

  const [mode, setMode] = useState('focus')
  const [customMin, setCustomMin] = useState(15)
  const [muted, setMuted] = useState(() => loadPref('muted', false))
  const [speciesId, setSpeciesId] = useState(() => loadStrPref('species', 'amanita'))
  const [justUnlocked, setJustUnlocked] = useState([])

  // Si la especie elegida quedó bloqueada (ej. tras vaciar el micelio), volvemos
  // a la primera siempre disponible.
  useEffect(() => {
    if (total < getSpecies(speciesId).unlockAt) setSpeciesId('amanita')
  }, [total, speciesId])

  const species = getSpecies(speciesId)

  const selectedMin = mode === 'focus' ? 25 : mode === 'short' ? 5 : customMin
  const durationMs = selectedMin * 60000

  // Al COMPLETAR: suena, suma el hongo y detecta si se desbloqueó una especie.
  const handleComplete = useCallback(() => {
    if (!muted) playChime()
    const newTotal = total + 1
    setJustUnlocked(SPECIES.filter((s) => s.unlockAt === newTotal))
    addMushroom({ durationMin: selectedMin, variety: speciesId })
  }, [muted, addMushroom, selectedMin, speciesId, total])

  const timer = useTimer({ durationMs, speed: SPEED, onComplete: handleComplete })

  const handleStart = () => {
    unlockAudio() // desbloquea el audio dentro del gesto del usuario
    if (timer.status === 'idle') setJustUnlocked([])
    timer.start()
  }

  const handleSelectSpecies = (id) => {
    setSpeciesId(id)
    saveStrPref('species', id)
  }

  const toggleMute = () => {
    setMuted((m) => {
      const next = !m
      savePref('muted', next)
      return next
    })
  }

  const handleClear = () => {
    if (window.confirm('¿Vaciar tu micelio? Se borrarán todos los hongos guardados.')) {
      clearMicelio()
    }
  }

  return (
    <div className="app">
      <div className="app__wrap">
        <header className="app__header">
          <div className="brand">
            <SpeciesArt svg={getSpecies('amanita').svg} size={38} className="brand__logo" />
            <div>
              <h1 className="brand__name">Micelio</h1>
              <p className="brand__tag">enfoque que crece · Fungi™</p>
            </div>
          </div>
          {SPEED > 1 && <span className="turbo" title="Modo demo rápido">turbo ×{SPEED}</span>}
        </header>

        <main className="app__main">
          <Timer
            status={timer.status}
            remainingMs={timer.remainingMs}
            progress={timer.progress}
            species={species}
            justUnlocked={justUnlocked}
            picker={
              <SpeciesPicker
                total={total}
                selectedId={speciesId}
                onSelect={handleSelectSpecies}
              />
            }
            presets={PRESETS}
            mode={mode}
            customMin={customMin}
            onPickPreset={(key) => setMode(key)}
            onPickCustom={() => setMode('custom')}
            onCustomMinChange={(n) => {
              setCustomMin(Math.max(1, Math.min(90, n)))
              setMode('custom')
            }}
            onStart={handleStart}
            onPause={timer.pause}
            onReset={timer.reset}
            onAbandon={timer.abandon}
          />

          <Stats today={today} total={total} streak={streak} />

          <MicelioGrid mushrooms={mushrooms} />

          <Guide mushrooms={mushrooms} total={total} />

          {mushrooms.length > 0 && (
            <div className="share-row">
              <ShareButton mushrooms={mushrooms} total={total} streak={streak} />
            </div>
          )}
        </main>

        <footer className="app__footer">
          <button type="button" className="linkbtn" onClick={toggleMute}>
            {muted ? '🔇 Sonido apagado' : '🔊 Sonido'}
          </button>
          {mushrooms.length > 0 && (
            <button type="button" className="linkbtn" onClick={handleClear}>
              Vaciar micelio
            </button>
          )}
          <span className="credit">Clon de Forest · hecho dirigiendo Claude Code</span>
        </footer>
      </div>
    </div>
  )
}
