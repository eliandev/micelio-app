import SpeciesArt from './SpeciesArt.jsx'
import { SPECIES, nextUnlock } from '../lib/species.js'

/**
 * Selector de especie (visible sólo en reposo). Las especies bloqueadas se ven
 * como silueta misteriosa con su umbral de desbloqueo; a más hongos cultivados,
 * más especies disponibles.
 */
export default function SpeciesPicker({ total, selectedId, onSelect }) {
  const next = nextUnlock(total)
  return (
    <div className="picker">
      <p className="picker__label">Elegí qué cultivar</p>
      <div className="picker__row" role="listbox" aria-label="Especie a cultivar">
        {SPECIES.map((s) => {
          const locked = total < s.unlockAt
          return (
            <button
              key={s.id}
              type="button"
              role="option"
              aria-selected={s.id === selectedId}
              disabled={locked}
              className={`pick${s.id === selectedId ? ' pick--on' : ''}${locked ? ' pick--locked' : ''}`}
              onClick={() => onSelect(s.id)}
              title={
                locked
                  ? `Se desbloquea a los ${s.unlockAt} hongos`
                  : `${s.name} · ${s.sci}`
              }
            >
              <SpeciesArt svg={s.svg} size={38} />
              <span className="pick__name">{locked ? `${s.unlockAt} 🍄` : s.name}</span>
            </button>
          )
        })}
      </div>
      {next && (
        <p className="picker__next">
          Próxima especie a los <strong>{next.unlockAt}</strong> hongos cultivados
        </p>
      )}
    </div>
  )
}
