/**
 * Dibuja la ilustración SVG de una especie (string de species.js) a un tamaño
 * dado. Si `size` es null, el tamaño lo controla el CSS del contenedor
 * (lo usa el escenario de crecimiento del timer).
 *
 * Las ilustraciones viven como strings para poder reutilizarlas también en el
 * canvas de la carta compartible (una sola fuente de verdad).
 */
export default function SpeciesArt({ svg, size = 54, className = '', title }) {
  const style = size == null ? undefined : { width: size, height: (size * 140) / 120 }
  return (
    <span
      className={`species-art${className ? ` ${className}` : ''}`}
      style={style}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
