import SpeciesArt from './SpeciesArt.jsx'

const clamp01 = (x) => Math.min(1, Math.max(0, x))
const easeOut = (t) => 1 - Math.pow(1 - t, 3)

/**
 * Escenario de crecimiento. Refleja el % REAL de la sesión (`progress` 0→1):
 *
 *   0–16%   espora en la tierra, el micelio se extiende bajo el suelo
 *   10–45%  brote (primordio) que va engordando
 *   38–100% la ilustración de la especie emerge del suelo y crece a tamaño
 *           completo (crossfade con el brote)
 *
 * status="abandoned" → todo se marchita (gris + caído).
 * status="completed" → hongo pleno + brillo de cosecha (CSS).
 */
export default function Mushroom({ progress = 0, status = 'idle', species, size = 240 }) {
  const withered = status === 'abandoned'
  const p = status === 'completed' ? 1 : clamp01(progress)

  const mycOpacity = clamp01((p - 0.02) / 0.1)
  const sporeOpacity = clamp01(1 - p / 0.16)

  // Brote: aparece, engorda y le cede el lugar a la especie.
  const sproutIn = clamp01((p - 0.1) / 0.08)
  const sproutOut = 1 - clamp01((p - 0.4) / 0.1)
  const sproutOpacity = sproutIn * sproutOut
  const sproutScale = 0.35 + 0.85 * clamp01((p - 0.1) / 0.3)

  // La especie emerge desde el suelo.
  const artT = easeOut(clamp01((p - 0.38) / 0.62))
  const artOpacity = clamp01((p - 0.38) / 0.12)
  const artScale = 0.22 + 0.78 * artT

  const label = withered
    ? 'Hongo marchito'
    : status === 'completed'
      ? `${species.name} completo`
      : `${species.name} creciendo, ${Math.round(p * 100)}%`

  const cls = [
    'grow',
    withered ? 'grow--withered' : '',
    status === 'completed' ? 'grow--completed' : '',
    status === 'running' ? 'grow--running' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={cls} style={{ width: size }} role="img" aria-label={label}>
      {/* Escena base: suelo, micelio subterráneo, espora, brote, esporas al aire */}
      <svg className="grow__scene" viewBox="0 0 200 230" aria-hidden="true">
        {/* Micelio bajo tierra */}
        <g
          style={{ opacity: mycOpacity }}
          stroke="var(--clay)"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
          className="grow__myc"
        >
          <path d="M100 190 C80 200 60 201 44 212" />
          <path d="M100 190 C120 200 140 201 156 212" />
          <path d="M100 190 C90 203 84 213 74 226" />
          <path d="M100 190 C110 203 116 213 126 226" />
          <path d="M100 190 C100 204 100 216 100 228" />
          <circle cx="44" cy="212" r="2.2" fill="var(--clay)" stroke="none" />
          <circle cx="156" cy="212" r="2.2" fill="var(--clay)" stroke="none" />
          <circle cx="100" cy="228" r="2.2" fill="var(--clay)" stroke="none" />
        </g>

        {/* Tierra */}
        <ellipse cx="100" cy="194" rx="80" ry="15" fill="#8a7256" opacity="0.35" />
        <ellipse cx="100" cy="192" rx="68" ry="11" fill="#6f5c46" opacity="0.3" />
        {/* Piedritas y hierba */}
        <circle cx="46" cy="196" r="2.4" fill="#a3907a" opacity="0.6" />
        <circle cx="150" cy="198" r="1.8" fill="#a3907a" opacity="0.5" />
        <path d="M36 190 C37 184 37 181 36 177" stroke="var(--sage)" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
        <path d="M42 191 C44 185 44 182 43 178" stroke="var(--sage)" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" />
        <path d="M162 191 C161 185 161 182 162 178" stroke="var(--sage)" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />

        {/* Espora (sólo al inicio) */}
        <g style={{ opacity: sporeOpacity }}>
          <ellipse cx="100" cy="186" rx="10" ry="8" fill="var(--cream)" stroke="var(--clay)" strokeWidth="1.5" />
          <circle cx="97" cy="184" r="1.4" fill="var(--clay)" />
          <circle cx="103" cy="187" r="1.2" fill="var(--clay)" />
        </g>

        {/* Brote / primordio */}
        <g
          style={{ opacity: sproutOpacity }}
          transform={`translate(100 190) scale(${sproutScale})`}
        >
          <path d="M-11 0 C-11 -18 -6 -26 0 -26 C6 -26 11 -18 11 0 Z" fill="#efe5cf" stroke="#dccfb2" strokeWidth="1.5" />
          <ellipse cx="0" cy="-22" rx="7" ry="4.5" fill="#e4d6b8" />
        </g>

        {/* Esporas flotando (visibles sólo mientras corre — CSS) */}
        <g className="grow__spores" fill="var(--clay)">
          <circle className="fspore fspore--1" cx="72" cy="120" r="2" />
          <circle className="fspore fspore--2" cx="132" cy="140" r="1.6" />
          <circle className="fspore fspore--3" cx="102" cy="95" r="1.4" />
        </g>
      </svg>

      {/* La especie elegida, emergiendo del suelo */}
      <div
        className="grow__art"
        style={{
          opacity: artOpacity,
          transform: `translateX(-50%) scale(${artScale})${withered ? ' rotate(-14deg)' : ''}`,
        }}
      >
        <SpeciesArt svg={species.svg} size={null} />
      </div>
    </div>
  )
}
