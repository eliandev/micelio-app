import { useState } from 'react'
import Mushroom from './Mushroom.jsx'
import { formatClock } from '../lib/date.js'

/**
 * Tarjeta principal: el hongo que crece, el reloj mm:ss, el selector de especie
 * y duración (en reposo) y los controles según el estado del timer.
 * Al completar, enseña el dato real de la especie cosechada.
 */
export default function Timer({
  status,
  remainingMs,
  progress,
  species,
  justUnlocked,
  picker,
  presets,
  mode,
  customMin,
  onPickPreset,
  onPickCustom,
  onCustomMinChange,
  onStart,
  onPause,
  onReset,
  onAbandon,
}) {
  const [confirmAbandon, setConfirmAbandon] = useState(false)
  const idle = status === 'idle'

  const captions = {
    idle: 'Listo para enfocarte',
    running: `Cultivando ${species.name}…`,
    paused: 'En pausa',
    completed: `¡Cosecha lista! ${species.name} se une a tu micelio`,
    abandoned: 'Se marchitó 🥀 — esta sesión no cuenta',
  }

  // Al pedir confirmación, pausamos el timer para que NO pueda completarse
  // "por debajo" del diálogo. "Seguir enfocado" reanuda; "Sí" marchita.
  const openConfirm = () => {
    onPause()
    setConfirmAbandon(true)
  }
  const keepFocus = () => {
    setConfirmAbandon(false)
    onStart()
  }
  const handleAbandon = () => {
    setConfirmAbandon(false)
    onAbandon()
  }

  return (
    <section className="timer card" aria-live="polite">
      <div className="timer__stage">
        <Mushroom progress={progress} status={status} species={species} />
      </div>

      <div className={`timer__clock${status === 'running' ? ' is-running' : ''}`}>
        {formatClock(remainingMs)}
      </div>
      <p className="timer__caption">{captions[status]}</p>
      {(status === 'running' || status === 'paused') && (
        <p className="timer__sci">
          <i>{species.sci}</i>
        </p>
      )}

      {status === 'completed' && (
        <div className="factbox">
          <span className="factbox__tag">¿Sabías que…?</span>
          {species.fact}
        </div>
      )}

      {status === 'completed' && justUnlocked.length > 0 && (
        <div className="unlockbox">
          🔓 ¡Nueva especie en tu guía: <strong>{justUnlocked.map((s) => s.name).join(' y ')}</strong>!
        </div>
      )}

      {idle && picker}

      {idle && (
        <div className="presets" role="group" aria-label="Duración de la sesión">
          {presets.map((pr) => (
            <button
              key={pr.key}
              type="button"
              className={`chip${mode === pr.key ? ' chip--on' : ''}`}
              onClick={() => onPickPreset(pr.key)}
            >
              {pr.label} <small>{pr.min} min</small>
            </button>
          ))}
          <button
            type="button"
            className={`chip${mode === 'custom' ? ' chip--on' : ''}`}
            onClick={onPickCustom}
          >
            Personalizado
          </button>

          {mode === 'custom' && (
            <div className="stepper" role="group" aria-label="Minutos personalizados">
              <button
                type="button"
                onClick={() => onCustomMinChange(customMin - 1)}
                aria-label="Un minuto menos"
              >
                −
              </button>
              <span className="stepper__value">
                {customMin}
                <small>min</small>
              </span>
              <button
                type="button"
                onClick={() => onCustomMinChange(customMin + 1)}
                aria-label="Un minuto más"
              >
                +
              </button>
            </div>
          )}
        </div>
      )}

      <div className="timer__controls">
        {status === 'idle' && (
          <button type="button" className="btn btn--primary" onClick={onStart}>
            Plantar espora 🌱
          </button>
        )}

        {status === 'running' && !confirmAbandon && (
          <>
            <button type="button" className="btn btn--primary" onClick={onPause}>
              Pausar
            </button>
            <button type="button" className="btn btn--ghost" onClick={openConfirm}>
              Abandonar
            </button>
          </>
        )}

        {status === 'paused' && !confirmAbandon && (
          <>
            <button type="button" className="btn btn--primary" onClick={onStart}>
              Reanudar
            </button>
            <button type="button" className="btn btn--ghost" onClick={onReset}>
              Reiniciar
            </button>
            <button type="button" className="btn btn--ghost" onClick={openConfirm}>
              Abandonar
            </button>
          </>
        )}

        {confirmAbandon && (
          <div className="confirm">
            <span className="confirm__msg">¿Abandonar? El hongo se marchita.</span>
            <div className="confirm__actions">
              <button type="button" className="btn btn--danger" onClick={handleAbandon}>
                Sí, abandonar
              </button>
              <button type="button" className="btn btn--ghost" onClick={keepFocus}>
                Seguir enfocado
              </button>
            </div>
          </div>
        )}

        {status === 'completed' && (
          <button type="button" className="btn btn--primary" onClick={onReset}>
            Plantar otra 🍄
          </button>
        )}

        {status === 'abandoned' && (
          <button type="button" className="btn btn--primary" onClick={onReset}>
            Intentar de nuevo
          </button>
        )}
      </div>
    </section>
  )
}
