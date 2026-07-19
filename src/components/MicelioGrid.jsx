import SpeciesArt from './SpeciesArt.jsx'
import { getSpecies } from '../lib/species.js'

const dateFmt = new Intl.DateTimeFormat('es', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

function titleFor(m) {
  const sp = getSpecies(m.variety)
  const when = (() => {
    try {
      return dateFmt.format(new Date(m.ts))
    } catch {
      return ''
    }
  })()
  return `${sp.name} · ${when}${m.durationMin ? ` · ${m.durationMin} min` : ''}`
}

/** Fondo decorativo de hebras de micelio (evoca la red que conecta los hongos). */
function MyceliumBg() {
  return (
    <svg className="myc-bg" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="var(--clay)" strokeWidth="1">
        <path d="M0 60 C80 40 120 90 200 70 S340 50 400 80" />
        <path d="M0 150 C90 130 150 180 220 150 S330 130 400 160" />
        <path d="M0 240 C70 220 140 260 210 235 S340 220 400 250" />
        <path d="M60 0 C50 80 90 140 70 220 S90 280 80 300" />
        <path d="M200 0 C190 70 220 150 205 220 S210 280 200 300" />
        <path d="M330 0 C320 80 350 150 335 230 S340 280 330 300" />
      </g>
      <g fill="var(--clay)">
        <circle cx="200" cy="70" r="2.5" />
        <circle cx="220" cy="150" r="2.5" />
        <circle cx="210" cy="235" r="2.5" />
        <circle cx="70" cy="220" r="2.5" />
        <circle cx="335" cy="230" r="2.5" />
      </g>
    </svg>
  )
}

/** La grilla "Tu micelio": todos los hongos completados, persistidos. */
export default function MicelioGrid({ mushrooms }) {
  return (
    <section className="micelio card">
      <header className="micelio__head">
        <h2 className="micelio__title">Tu micelio</h2>
        {mushrooms.length > 0 && (
          <span className="micelio__count">
            {mushrooms.length} {mushrooms.length === 1 ? 'hongo' : 'hongos'}
          </span>
        )}
      </header>

      {mushrooms.length === 0 ? (
        <div className="micelio__empty">
          <SpeciesArt svg={getSpecies('amanita').svg} size={64} className="species-art--faded" />
          <p className="micelio__empty-title">Tu micelio está por brotar</p>
          <p className="muted">
            Completá tu primera sesión de enfoque para plantar el primer hongo.
          </p>
        </div>
      ) : (
        <div className="micelio__stage">
          <MyceliumBg />
          <div className="micelio__grid">
            {mushrooms.map((m, i) => (
              <div className="node" key={m.id} style={{ '--i': i }} title={titleFor(m)}>
                <SpeciesArt svg={getSpecies(m.variety).svg} size={46} title={titleFor(m)} />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
