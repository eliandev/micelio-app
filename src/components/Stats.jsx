/** Tres contadores: sesiones de hoy, total de hongos y racha de días. */
export default function Stats({ today, total, streak }) {
  const items = [
    { key: 'today', label: 'Hoy', value: today, hint: today === 1 ? 'sesión' : 'sesiones', icon: '🌱' },
    { key: 'total', label: 'Micelio', value: total, hint: total === 1 ? 'hongo' : 'hongos', icon: '🍄' },
    { key: 'streak', label: 'Racha', value: streak, hint: streak === 1 ? 'día' : 'días', icon: '🔥' },
  ]
  return (
    <section className="stats" aria-label="Tus estadísticas">
      {items.map((it) => (
        <div className="stat" key={it.key}>
          <span className="stat__icon" aria-hidden="true">{it.icon}</span>
          <span className="stat__value">{it.value}</span>
          <span className="stat__label">
            {it.label} <small>· {it.hint}</small>
          </span>
        </div>
      ))}
    </section>
  )
}
