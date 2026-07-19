import { useState } from 'react'
import { SPECIES, getSpecies } from '../lib/species.js'

// Genera una carta PNG "Mi micelio" para compartir en redes, reutilizando las
// MISMAS ilustraciones SVG de la app (species.js) dibujadas sobre canvas.
// Todo local: la imagen se descarga al hacer click.

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

/** Convierte un string SVG en una Image lista para drawImage. */
function svgToImage(svgStr) {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgStr], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = (e) => {
      URL.revokeObjectURL(url)
      reject(e)
    }
    img.src = url
  })
}

async function generateCard({ mushrooms, total, streak }) {
  const W = 1080
  const H = 1350

  // Cargar una imagen por especie usada (se reutiliza para cada hongo).
  const usedIds = [...new Set(mushrooms.map((m) => m.variety))]
  const entries = await Promise.all(
    usedIds.map(async (id) => [id, await svgToImage(getSpecies(id).svg)]),
  )
  const imgs = Object.fromEntries(entries)

  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  // Fondo pergamino + marco doble (estética de guía de campo)
  ctx.fillStyle = '#f2ecdf'
  ctx.fillRect(0, 0, W, H)
  ctx.strokeStyle = '#d6c8ae'
  ctx.lineWidth = 6
  roundRect(ctx, 40, 40, W - 80, H - 80, 40)
  ctx.stroke()
  ctx.lineWidth = 2
  roundRect(ctx, 56, 56, W - 112, H - 112, 30)
  ctx.stroke()

  ctx.textAlign = 'center'

  // Título
  ctx.fillStyle = '#362b22'
  ctx.font = 'bold 84px Georgia, serif'
  ctx.fillText('Mi micelio', W / 2, 180)

  // Subtítulo
  ctx.fillStyle = '#6b5a4a'
  ctx.font = '30px Arial, sans-serif'
  ctx.fillText('Fungi™ · enfoque que crece', W / 2, 232)

  // Línea de estadísticas
  const speciesCount = usedIds.length
  ctx.fillStyle = '#9f5240'
  ctx.font = 'bold 38px Georgia, serif'
  const racha = `${streak} ${streak === 1 ? 'día' : 'días'}`
  ctx.fillText(
    `🍄 ${total} hongos   ·   ${speciesCount}/${SPECIES.length} especies   ·   🔥 ${racha}`,
    W / 2,
    318,
  )

  // Grilla de hongos (con las ilustraciones reales)
  const startY = 380
  const areaX = 110
  const areaW = W - 220
  const cols = 7
  const cell = areaW / cols
  const imgW = 104
  const imgH = (imgW * 140) / 120
  const rowH = 148
  const maxRows = 6
  const maxShown = cols * maxRows
  const overflow = mushrooms.length > maxShown
  const shown = overflow ? mushrooms.slice(0, maxShown - 1) : mushrooms

  shown.forEach((m, i) => {
    const col = i % cols
    const row = Math.floor(i / cols)
    const cx = areaX + col * cell + cell / 2
    const baseY = startY + row * rowH + rowH - 14
    // Sombrita de suelo
    ctx.fillStyle = 'rgba(54,43,34,0.10)'
    ctx.beginPath()
    ctx.ellipse(cx, baseY - 4, imgW * 0.32, 8, 0, 0, Math.PI * 2)
    ctx.fill()
    const img = imgs[m.variety]
    if (img) ctx.drawImage(img, cx - imgW / 2, baseY - imgH, imgW, imgH)
  })

  if (overflow) {
    const i = maxShown - 1
    const col = i % cols
    const row = Math.floor(i / cols)
    const cx = areaX + col * cell + cell / 2
    const cy = startY + row * rowH + rowH / 2
    ctx.fillStyle = '#6b5a4a'
    ctx.font = 'bold 36px Georgia, serif'
    ctx.fillText(`+${mushrooms.length - (maxShown - 1)}`, cx, cy)
  }

  // Pie
  ctx.fillStyle = '#6b5a4a'
  ctx.font = '26px Arial, sans-serif'
  ctx.fillText('Creado con Micelio — mi versión de Forest', W / 2, H - 90)

  // Descargar
  const url = canvas.toDataURL('image/png')
  const a = document.createElement('a')
  a.href = url
  a.download = 'mi-micelio.png'
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export default function ShareButton({ mushrooms, total, streak }) {
  const [busy, setBusy] = useState(false)

  const handleClick = async () => {
    if (busy) return
    setBusy(true)
    try {
      await generateCard({ mushrooms, total, streak })
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('No se pudo generar la carta:', err)
    } finally {
      setBusy(false)
    }
  }

  return (
    <button type="button" className="btn btn--soft" onClick={handleClick} disabled={busy}>
      {busy ? 'Generando…' : 'Compartir mi micelio 📸'}
    </button>
  )
}
