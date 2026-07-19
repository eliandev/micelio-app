// ============================================================================
// MICELIO — Las 12 especies del juego
//
// Cada especie tiene su ilustración SVG propia (estilo guía de campo), nombre
// real, nombre científico, categoría, un dato educativo y el umbral de
// desbloqueo (total de hongos cultivados). Este archivo es la única fuente de
// verdad: el timer, la grilla, la guía y la carta PNG dibujan desde acá.
//
// Notas de arte:
// - viewBox común "0 0 120 140", hongo centrado en x=60, base en y≈126-128.
// - SIN sombra de suelo (cada contexto pone la suya).
// - Colores en hex literal (nada de var(--x): el canvas de la carta PNG
//   renderiza estos SVG fuera del documento y no vería las variables CSS).
// - IDs de gradientes prefijados por especie para no colisionar entre sí.
// ============================================================================

export const BADGES = {
  comestible: { label: 'Comestible', bg: '#83904f' },
  medicinal: { label: 'Medicinal', bg: '#b98a2e' },
  toxico: { label: 'Tóxico', bg: '#9f5240' },
}

export const SPECIES = [
  {
    id: 'amanita',
    name: 'Matamoscas',
    sci: 'Amanita muscaria',
    badge: 'toxico',
    unlockAt: 0,
    fact:
      'El hongo de los cuentos y los videojuegos. Es tóxico —jamás se come—, pero vive en simbiosis con abedules y pinos: sus hilos ayudan al árbol a beber agua, y el árbol le paga con azúcar.',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="120" height="140">
<defs><linearGradient id="amCap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8544a"/><stop offset="1" stop-color="#992a20"/></linearGradient></defs>
<path d="M53 60 C52 84 50 106 50 126 L70 126 C70 106 68 84 67 60 Z" fill="#f6efdf" stroke="#e0d3b8" stroke-width="1.5"/>
<ellipse cx="60" cy="126" rx="13" ry="7" fill="#efe5cf" stroke="#dccfb2" stroke-width="1.5"/>
<path d="M49 76 C53 83 67 83 71 76 C71 88 49 88 49 76 Z" fill="#f2ead8" stroke="#ddd0b4" stroke-width="1"/>
<path d="M20 60 C20 32 38 16 60 16 C82 16 100 32 100 60 C100 67 82 70 60 70 C38 70 20 67 20 60 Z" fill="url(#amCap)"/>
<path d="M22 61 C40 69 80 69 98 61" fill="none" stroke="#7e241c" stroke-width="2.5" opacity=".45"/>
<g fill="#fbf3df" opacity=".95">
<ellipse cx="42" cy="32" rx="4.6" ry="3.4"/><ellipse cx="63" cy="24" rx="5" ry="3.6"/><ellipse cx="83" cy="38" rx="4" ry="3"/>
<ellipse cx="52" cy="48" rx="3.4" ry="2.6"/><ellipse cx="74" cy="54" rx="3.6" ry="2.6"/><ellipse cx="30" cy="50" rx="3" ry="2.3"/><ellipse cx="90" cy="54" rx="2.6" ry="2"/>
</g>
<ellipse cx="45" cy="30" rx="12" ry="6" fill="#ffffff" opacity=".18" transform="rotate(-18 45 30)"/>
</svg>`,
  },
  {
    id: 'champinon',
    name: 'Champiñón',
    sci: 'Agaricus bisporus',
    badge: 'comestible',
    unlockAt: 1,
    fact:
      "El hongo más cultivado del planeta. Blanco de joven, 'crimini' de adolescente y 'portobello' de adulto: los tres son la misma especie a distinta edad.",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="120" height="140">
<defs><radialGradient id="chCap" cx=".38" cy=".28" r=".95"><stop offset="0" stop-color="#fffdf6"/><stop offset=".65" stop-color="#f2e9d4"/><stop offset="1" stop-color="#d8caac"/></radialGradient></defs>
<path d="M51 126 C51 106 52 96 53 88 L67 88 C68 96 69 106 69 126 Z" fill="#f4ecd9" stroke="#e0d4ba" stroke-width="1.5"/>
<path d="M51 94 C57 99 63 99 69 94" fill="none" stroke="#d8cbae" stroke-width="2"/>
<path d="M24 72 C24 42 40 26 60 26 C80 26 96 42 96 72 C96 80 82 84 60 84 C38 84 24 80 24 72 Z" fill="url(#chCap)" stroke="#d9cbae" stroke-width="1"/>
<path d="M26 74 C42 82 78 82 94 74" fill="none" stroke="#c79a84" stroke-width="3" opacity=".5"/>
<ellipse cx="46" cy="42" rx="14" ry="7" fill="#ffffff" opacity=".4" transform="rotate(-16 46 42)"/>
</svg>`,
  },
  {
    id: 'enoki',
    name: 'Enoki',
    sci: 'Flammulina velutipes',
    badge: 'comestible',
    unlockAt: 2,
    fact:
      'En el bosque es naranja, bajito y de sombrero ancho. Cultivado a oscuras y casi sin oxígeno se vuelve blanco, larguísimo y fino. La luz lo transforma por completo.',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="120" height="140">
<g fill="none" stroke="#f2ead6" stroke-width="5" stroke-linecap="round">
<path d="M46 124 C45 104 43 88 41 74"/><path d="M53 124 C52 100 51 84 50 66"/><path d="M60 124 C60 102 60 84 60 60"/>
<path d="M67 124 C67 100 68 84 69 68"/><path d="M74 124 C75 106 77 92 79 78"/><path d="M50 124 C48 108 46 98 44 88"/><path d="M70 124 C71 110 73 102 75 94"/>
</g>
<ellipse cx="60" cy="124" rx="20" ry="6.5" fill="#e6dabf"/>
<g fill="#ecd7a4" stroke="#cdb078" stroke-width="1.2">
<circle cx="41" cy="72" r="6"/><circle cx="50" cy="64" r="6.5"/><circle cx="60" cy="58" r="7"/><circle cx="69" cy="66" r="6.5"/>
<circle cx="79" cy="76" r="6"/><circle cx="44" cy="86" r="5"/><circle cx="75" cy="92" r="5"/>
</g>
</svg>`,
  },
  {
    id: 'shiitake',
    name: 'Shiitake',
    sci: 'Lentinula edodes',
    badge: 'comestible',
    unlockAt: 3,
    fact:
      "Se cultiva sobre troncos en Asia desde hace más de mil años. Su nombre en japonés significa 'hongo del árbol shii'. Es una bomba de umami, el quinto sabor.",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="120" height="140">
<defs><linearGradient id="shCap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5734"/><stop offset="1" stop-color="#4a2a12"/></linearGradient></defs>
<path d="M54 126 C53 112 52 104 50 96 L68 94 C67 104 67 112 68 126 Z" fill="#e9ddc2" stroke="#d6c6a2" stroke-width="1.5"/>
<path d="M18 82 C18 54 38 40 60 40 C82 40 102 54 102 82 C102 90 84 94 60 94 C36 94 18 90 18 82 Z" fill="url(#shCap)"/>
<path d="M20 84 C40 92 80 92 100 84" fill="none" stroke="#d9c8a4" stroke-width="2.5" opacity=".75"/>
<g stroke="#f3e8d2" stroke-width="3.5" stroke-linecap="round" opacity=".9">
<path d="M36 56 L46 53"/><path d="M56 46 L66 46"/><path d="M74 54 L83 58"/><path d="M44 68 L54 70"/><path d="M66 72 L76 70"/><path d="M28 68 L36 72"/>
</g>
<ellipse cx="44" cy="52" rx="13" ry="6" fill="#ffffff" opacity=".12" transform="rotate(-14 44 52)"/>
</svg>`,
  },
  {
    id: 'rebozuelo',
    name: 'Rebozuelo',
    sci: 'Cantharellus cibarius',
    badge: 'comestible',
    unlockAt: 5,
    fact:
      'Dorado y con aroma a damasco. Es casi imposible de cultivar: sólo crece en simbiosis con árboles vivos, así que cada uno que ves fue recolectado en un bosque.',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="120" height="140">
<defs><linearGradient id="reBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eebc45"/><stop offset="1" stop-color="#bd831c"/></linearGradient></defs>
<path d="M60 128 C56 112 52 103 44 96 C33 89 27 79 29 68 C36 74 47 77 60 77 C73 77 84 74 91 68 C93 79 87 89 76 96 C68 103 64 112 60 128 Z" fill="url(#reBody)"/>
<g stroke="#a8741a" stroke-width="1.6" stroke-linecap="round" opacity=".5" fill="none">
<path d="M60 118 L60 92"/><path d="M52 112 C49 102 44 96 38 90"/><path d="M68 112 C71 102 76 96 82 90"/>
<path d="M47 104 C42 96 37 90 33 82"/><path d="M73 104 C78 96 83 90 87 82"/>
</g>
<path d="M29 68 Q36 60 44 65 Q52 57 60 63 Q68 56 76 63 Q84 59 91 68 Q78 76 60 76 Q42 76 29 68 Z" fill="#f3cd66"/>
<ellipse cx="50" cy="67" rx="10" ry="4" fill="#ffffff" opacity=".28" transform="rotate(-10 50 67)"/>
</svg>`,
  },
  {
    id: 'porcini',
    name: 'Porcini',
    sci: 'Boletus edulis',
    badge: 'comestible',
    unlockAt: 7,
    fact:
      'El rey de la cocina del bosque. No tiene láminas: bajo el sombrero esconde una esponja de tubos diminutos donde maduran sus esporas.',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="120" height="140">
<defs><linearGradient id="poCap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c08948"/><stop offset=".55" stop-color="#96602c"/><stop offset="1" stop-color="#6d4017"/></linearGradient></defs>
<path d="M42 126 C38 104 41 86 47 72 L73 72 C79 86 82 104 78 126 Z" fill="#efe3c8" stroke="#dccb9f" stroke-width="1.5"/>
<g stroke="#d3bf92" stroke-width="1.4" opacity=".6">
<path d="M48 88 L56 96"/><path d="M56 88 L48 96"/><path d="M62 94 L70 102"/><path d="M70 94 L62 102"/><path d="M52 106 L59 113"/><path d="M59 106 L52 113"/>
</g>
<ellipse cx="60" cy="74" rx="33" ry="8" fill="#e7d7a4"/>
<path d="M18 66 C18 36 36 20 60 20 C84 20 102 36 102 66 C102 74 84 78 60 78 C36 78 18 74 18 66 Z" fill="url(#poCap)"/>
<ellipse cx="44" cy="34" rx="16" ry="8" fill="#ffffff" opacity=".18" transform="rotate(-14 44 34)"/>
</svg>`,
  },
  {
    id: 'colmenilla',
    name: 'Colmenilla',
    sci: 'Morchella esculenta',
    badge: 'comestible',
    unlockAt: 9,
    fact:
      'Su sombrero es un panal único en el reino fungi. Aparece en primavera y, misteriosamente, brota en masa después de los incendios forestales. Nunca se come cruda.',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="120" height="140">
<defs><linearGradient id="coCap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a1723d"/><stop offset="1" stop-color="#5a3a1c"/></linearGradient></defs>
<path d="M47 126 C47 112 45 106 45 100 L75 100 C75 106 73 112 73 126 Z" fill="#efe6cf" stroke="#ded0b0" stroke-width="1.5"/>
<path d="M60 12 C45 17 34 40 34 64 C34 86 44 100 60 102 C76 100 86 86 86 64 C86 40 75 17 60 12 Z" fill="url(#coCap)"/>
<g fill="#452b11" opacity=".78">
<ellipse cx="54" cy="30" rx="5" ry="7"/><ellipse cx="68" cy="34" rx="4.5" ry="6"/><ellipse cx="44" cy="48" rx="5" ry="7"/>
<ellipse cx="60" cy="50" rx="5.5" ry="7.5"/><ellipse cx="76" cy="52" rx="4.5" ry="6.5"/><ellipse cx="48" cy="68" rx="5" ry="7"/>
<ellipse cx="64" cy="70" rx="5.5" ry="7"/><ellipse cx="78" cy="72" rx="4" ry="5.5"/><ellipse cx="54" cy="88" rx="4.5" ry="5.5"/><ellipse cx="70" cy="88" rx="4" ry="5"/>
</g>
<path d="M52 18 C46 30 42 44 42 60" fill="none" stroke="#b98e55" stroke-width="1.6" opacity=".5"/>
</svg>`,
  },
  {
    id: 'amatista',
    name: 'Amatista',
    sci: 'Laccaria amethystina',
    badge: 'comestible',
    unlockAt: 12,
    fact:
      "Violeta brillante de joven, pero con la edad y la sequedad pierde el color hasta 'disfrazarse' de hongo común. Por eso la llaman la engañosa amatista.",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="120" height="140">
<defs><linearGradient id="azCap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6cba"/><stop offset="1" stop-color="#653c85"/></linearGradient></defs>
<path d="M33 126 C33 112 32 104 32 96 L40 96 C40 104 39 112 39 126 Z" fill="#d8c9e2" stroke="#bfa9ce" stroke-width="1.2"/>
<path d="M24 94 C24 80 30 73 36 73 C43 73 49 80 49 94 C49 98 43 100 36 100 C30 100 24 98 24 94 Z" fill="url(#azCap)"/>
<path d="M25 95 C31 99 42 99 48 95" fill="none" stroke="#563070" stroke-width="1.6" opacity=".5"/>
<path d="M85 126 C85 116 85 110 86 104 L92 104 C92 110 92 116 92 126 Z" fill="#d8c9e2" stroke="#bfa9ce" stroke-width="1.2"/>
<path d="M78 102 C78 92 82 87 88 87 C94 87 99 92 99 102 C99 105 94 106 88 106 C83 106 78 105 78 102 Z" fill="url(#azCap)"/>
<path d="M56 126 C55 108 55 96 54 84 L68 84 C67 96 67 108 68 126 Z" fill="#d8c9e2" stroke="#bfa9ce" stroke-width="1.4"/>
<path d="M40 80 C40 60 48 50 61 50 C74 50 82 60 82 80 C82 86 72 88 61 88 C50 88 40 86 40 80 Z" fill="url(#azCap)"/>
<path d="M42 81 C50 87 72 87 80 81" fill="none" stroke="#563070" stroke-width="2" opacity=".5"/>
<ellipse cx="53" cy="58" rx="9" ry="5" fill="#ffffff" opacity=".2" transform="rotate(-16 53 58)"/>
</svg>`,
  },
  {
    id: 'melena',
    name: 'Melena de león',
    sci: 'Hericium erinaceus',
    badge: 'medicinal',
    unlockAt: 15,
    fact:
      'Una cascada de púas blancas que al cocinarse sabe a marisco. Se investiga porque produce compuestos que estimulan el crecimiento de neuronas.',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="120" height="140">
<defs><radialGradient id="meBall" cx=".4" cy=".3" r=".95"><stop offset="0" stop-color="#fffdf4"/><stop offset=".7" stop-color="#f0e6cd"/><stop offset="1" stop-color="#dccbaa"/></radialGradient></defs>
<path d="M18 30 L34 26 L38 126 L14 126 Z" fill="#8f6f4e"/>
<path d="M24 34 L26 122" stroke="#6e5238" stroke-width="2" opacity=".5"/>
<path d="M31 30 L33 124" stroke="#6e5238" stroke-width="2" opacity=".35"/>
<circle cx="70" cy="76" r="40" fill="url(#meBall)"/>
<g stroke="#e6d8b8" stroke-width="3" stroke-linecap="round">
<path d="M44 102 L44 116"/><path d="M52 108 L52 124"/><path d="M60 111 L60 128"/><path d="M68 113 L68 129"/>
<path d="M76 113 L76 128"/><path d="M84 111 L84 126"/><path d="M92 107 L92 120"/><path d="M99 99 L99 110"/>
</g>
<g stroke="#ddcfa9" stroke-width="2.4" stroke-linecap="round" opacity=".9">
<path d="M52 86 L52 93"/><path d="M62 92 L62 99"/><path d="M72 94 L72 101"/><path d="M82 92 L82 99"/><path d="M90 84 L90 91"/>
<path d="M58 74 L58 80"/><path d="M70 78 L70 84"/><path d="M80 76 L80 82"/>
</g>
<ellipse cx="60" cy="56" rx="14" ry="8" fill="#ffffff" opacity=".4"/>
</svg>`,
  },
  {
    id: 'colapavo',
    name: 'Cola de pavo',
    sci: 'Trametes versicolor',
    badge: 'medicinal',
    unlockAt: 18,
    fact:
      'Abanicos de bandas multicolores sobre madera muerta. Es un descomponedor incansable: convierte troncos caídos en suelo nuevo para el bosque.',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="120" height="140">
<path d="M12 106 A48 48 0 0 1 108 106 Z" fill="#ece0c2"/>
<path d="M18 106 A42 42 0 0 1 102 106 Z" fill="#5c6b76"/>
<path d="M25 106 A35 35 0 0 1 95 106 Z" fill="#8a5f38"/>
<path d="M32 106 A28 28 0 0 1 88 106 Z" fill="#cdb48c"/>
<path d="M39 106 A21 21 0 0 1 81 106 Z" fill="#5b4636"/>
<path d="M46 106 A14 14 0 0 1 74 106 Z" fill="#a8713c"/>
<path d="M52 106 A8 8 0 0 1 68 106 Z" fill="#efe5cc"/>
<path d="M12 106 C10 116 14 124 22 126 L98 126 C106 124 110 116 108 106 Z" fill="#9a7c58"/>
<path d="M24 113 L88 113" stroke="#7b6044" stroke-width="2" opacity=".4"/>
<path d="M30 120 L80 120" stroke="#7b6044" stroke-width="2" opacity=".3"/>
</svg>`,
  },
  {
    id: 'reishi',
    name: 'Reishi',
    sci: 'Ganoderma lucidum',
    badge: 'medicinal',
    unlockAt: 22,
    fact:
      "El 'hongo de la inmortalidad': se usa en China y Japón desde hace 2 000 años. Es duro, barnizado y amargo — no va a la sartén, se toma en té.",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="120" height="140">
<defs><linearGradient id="rsCap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e2415"/><stop offset=".5" stop-color="#b4562a"/><stop offset=".8" stop-color="#e2b56a"/><stop offset="1" stop-color="#f6ead0"/></linearGradient></defs>
<path d="M30 126 C26 116 28 106 36 100 L48 106 C42 112 40 118 42 126 Z" fill="#5a3a22"/>
<path d="M34 100 C18 88 24 62 48 54 C72 46 98 56 104 74 C108 88 98 102 76 106 C58 110 44 108 34 100 Z" fill="url(#rsCap)"/>
<path d="M40 92 C34 80 40 66 54 60" fill="none" stroke="#7a3018" stroke-width="2" opacity=".35"/>
<path d="M50 96 C42 84 46 70 60 64" fill="none" stroke="#7a3018" stroke-width="2" opacity=".25"/>
<path d="M46 62 C58 54 76 54 88 62" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".3"/>
</svg>`,
  },
  {
    id: 'pedolobo',
    name: 'Pedo de lobo',
    sci: 'Calvatia gigantea',
    badge: 'comestible',
    unlockAt: 26,
    fact:
      'Puede crecer más grande que una sandía. Al madurar, una sola bola libera billones de esporas en una nube que parece humo — de ahí su nombre.',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="120" height="140">
<defs><radialGradient id="pfBall" cx=".38" cy=".3" r=".95"><stop offset="0" stop-color="#fffef8"/><stop offset=".62" stop-color="#f4ebd6"/><stop offset="1" stop-color="#d9c9a8"/></radialGradient></defs>
<g stroke="#83904f" stroke-width="2.5" stroke-linecap="round" fill="none">
<path d="M20 126 C22 118 22 114 20 108"/><path d="M26 126 C29 117 30 112 29 106"/>
<path d="M96 126 C94 117 93 112 94 106"/><path d="M102 126 C104 118 104 114 102 110"/>
</g>
<circle cx="60" cy="84" r="44" fill="url(#pfBall)"/>
<path d="M22 96 C30 118 90 118 98 96 C88 112 32 112 22 96 Z" fill="#e2d4b4" opacity=".55"/>
<g stroke="#d9c9a8" stroke-width="2" fill="none" opacity=".8">
<path d="M44 60 q4 -3 8 -1"/><path d="M68 52 q5 -2 9 1"/><path d="M80 72 q4 -1 7 2"/>
</g>
</svg>`,
  },
]

const byId = new Map(SPECIES.map((s) => [s.id, s]))

/** Devuelve la especie por id (fallback: la primera, Matamoscas). */
export function getSpecies(id) {
  return byId.get(id) || SPECIES[0]
}

/** Especies ya desbloqueadas con `total` hongos cultivados. */
export function unlockedSpecies(total) {
  return SPECIES.filter((s) => total >= s.unlockAt)
}

/** La próxima especie por desbloquear (o null si están todas). */
export function nextUnlock(total) {
  return (
    SPECIES.filter((s) => s.unlockAt > total).sort((a, b) => a.unlockAt - b.unlockAt)[0] ||
    null
  )
}

// Ids guardados por la versión anterior de la app → especie equivalente.
export const LEGACY_VARIETIES = {
  clay: 'porcini',
  sage: 'champinon',
  deep: 'reishi',
  golden: 'rebozuelo',
}
