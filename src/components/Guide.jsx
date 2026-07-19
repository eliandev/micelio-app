import { useMemo, useState } from 'react'
import SpeciesArt from './SpeciesArt.jsx'
import { SPECIES, BADGES, unlockedSpecies } from '../lib/species.js'

/**
 * "Guía de hongos": la parte educativa, con estética de póster de guía de
 * campo. Cada especie desbloqueada muestra su ilustración, nombre científico,
 * categoría y un dato real (expandible). Las bloqueadas son silutas misteriosas
 * que invitan a seguir cultivando.
 */
export default function Guide({ mushrooms, total }) {
  const [openId, setOpenId] = useState(null)

  // Cuántos cultivaste de cada especie (chip "×N" en su tarjeta).
  const counts = useMemo(() => {
    const c = {}
    for (const m of mushrooms) c[m.variety] = (c[m.variety] || 0) + 1
    return c
  }, [mushrooms])

  const discovered = unlockedSpecies(total).length

  return (
    <section className="guide card">
      <header className="guide__head">
        <h2 className="guide__title">Guía de hongos</h2>
        <p className="guide__sub">
          {discovered} de {SPECIES.length} especies descubiertas
        </p>
      </header>

      <div className="guide__intro">
        <span className="guide__intro-icon" aria-hidden="true">🕸️</span>
        <p>
          <strong>¿Sabías que el hongo es sólo el fruto?</strong> Debajo vive el{' '}
          <strong>micelio</strong>: una red de hilos finísimos que conecta raíces y
          árboles intercambiando agua, nutrientes y señales químicas. Los científicos
          la apodan la <em>wood wide web</em>, el internet del bosque. Cada sesión de
          enfoque que completás hace crecer la tuya.
        </p>
      </div>

      <div className="guide__grid">
        {SPECIES.map((s) => {
          const locked = total < s.unlockAt
          if (locked) {
            return (
              <div className="gcard gcard--locked" key={s.id}>
                <div className="gcard__art">
                  <SpeciesArt svg={s.svg} size={82} />
                </div>
                <p className="gcard__name">· · ·</p>
                <p className="gcard__hint">Se desbloquea a los {s.unlockAt} 🍄</p>
              </div>
            )
          }
          const open = openId === s.id
          const badge = BADGES[s.badge]
          const n = counts[s.id] || 0
          return (
            <button
              type="button"
              className={`gcard${open ? ' gcard--open' : ''}`}
              key={s.id}
              onClick={() => setOpenId(open ? null : s.id)}
              aria-expanded={open}
            >
              <div className="gcard__art">
                <SpeciesArt svg={s.svg} size={82} title={s.name} />
                {n > 0 && <span className="gcard__count">×{n}</span>}
              </div>
              <p className="gcard__name">{s.name}</p>
              <p className="gcard__sci">{s.sci}</p>
              <span className="gcard__badge" style={{ background: badge.bg }}>
                {badge.label}
              </span>
              {open && <p className="gcard__fact">{s.fact}</p>}
              <span className="gcard__more" aria-hidden="true">
                {open ? 'cerrar ▲' : 'saber más ▼'}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
