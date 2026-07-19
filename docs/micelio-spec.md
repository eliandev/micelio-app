# MICELIO — Spec del proyecto (Reto 8 Vibecoders)

Clon de **Forest** (timer de enfoque) con identidad **Fungi™**. En vez de plantar
un árbol, plantás una espora que crece en un hongo mientras te concentrás; cada
sesión completada suma un hongo a tu **micelio**, una red persistente que se
expande con tu constancia.

- **App clonada:** Forest (focus timer / productividad)
- **Agente:** Claude Code
- **Toque personal:** red de micelio persistente (no un árbol solo) + estética
  Fungi + carta compartible "mi micelio" para redes.

---

## Marca (tokens exactos)

Colores:
```
--parchment:      #f2ecdf
--parchment-deep: #e9e0cd
--cream:          #fbf7ec
--ink:            #362b22
--ink-soft:       #6b5a4a
--clay:           #a6765f
--amanita:        #be6b58
--amanita-deep:   #9f5240
--sage:           #83904f
--line:           #d6c8ae
```
Tipografía:
- Títulos / números del timer: **Cooper Black** (o "Cooper Black Std"; fallback a
  una serif redondeada pesada tipo "Georgia bold" si no hay licencia web).
- Todo lo demás: **Arial**.

Tono visual: orgánico, cálido, papel/pergamino, ilustración de hongos y micelio.

---

## Alcance (MVP primero, después crece)

### MVP (lo que hace que apruebe el reto — la mecánica REAL funciona)
1. **Timer de enfoque** con presets 25/5 (Pomodoro). Play, pausa, reset.
2. **Hongo que crece por etapas** sincronizado al timer: espora → tallo → hongo
   pequeño → hongo completo (4–5 estados SVG). El crecimiento refleja el % de
   tiempo transcurrido, no es decorativo.
3. **Penalización por abandono:** si el usuario da "Abandonar" antes de terminar,
   el hongo se marchita y NO se agrega al micelio. (Núcleo de Forest.)
4. **Micelio persistente:** cada sesión completada agrega un hongo a una grilla
   "Tu micelio". Se guarda en `localStorage` (persiste al recargar).
5. **Contadores:** sesiones completadas hoy + total de hongos + racha de días.

### Crecimiento (v2, si da el tiempo)
- Duraciones personalizables.
- Conexiones visuales de micelio (líneas) entre hongos de la grilla.
- Sonido suave al completar / ambiente de bosque (toggle).
- **Carta compartible**: genera una imagen PNG de "mi micelio" para postear.
- Variedad de hongos (se desbloquean por racha).

---

## Stack recomendado
- **Vite + React** (o HTML/JS puro si querés aún más simple).
- Sin backend: todo en `localStorage`.
- Hongos como **SVG inline** (escalan nítidos y se animan por CSS).
- Deploy en **Vercel** (link público para votar). Repo en GitHub para el demo.

---

## Cómo dirigir a Claude Code (orden de prompts)

El reto valora el proceso. Andá por pasos chicos y revisá cada uno antes de
seguir. No pidas todo de una.

**Paso 0 — Scaffold**
> "Creá un proyecto Vite + React llamado 'micelio'. Estructura mínima, un
> componente App vacío que renderice 'Micelio'. Configurá las variables CSS de
> marca en index.css con estos tokens: [pegá la paleta]. Fuente de títulos
> Cooper Black con fallback serif, resto Arial."

**Paso 1 — Timer funcional (lo primero que debe FUNCIONAR)**
> "Implementá un timer de enfoque de 25 min con play/pausa/reset. Mostrá
> mm:ss grande en Cooper Black. Al llegar a 0, disparar un callback
> onComplete(). Usá useEffect + setInterval bien limpiado. Sin diseño todavía,
> que funcione."

Revisá: ¿cuenta bien, pausa, resetea, no se acelera al re-render?

**Paso 2 — Hongo que crece**
> "Agregá un hongo SVG que crece en 5 etapas según el % de tiempo transcurrido
> del timer (0–20% espora, 20–40% tallo, ... 80–100% hongo completo). Dibujá
> los SVG con la paleta (sombrero amanita #be6b58, tallo cream, base sage).
> Animá la transición entre etapas con CSS."

**Paso 3 — Abandono y completado**
> "Si el usuario da 'Abandonar' antes de que el timer termine, el hongo se
> marchita (gris/caído) y NO cuenta. Si completa, onComplete agrega el hongo al
> estado 'micelio'. Persistí 'micelio' en localStorage."

**Paso 4 — Grilla del micelio + contadores**
> "Mostrá una grilla 'Tu micelio' con todos los hongos completados desde
> localStorage. Agregá contadores: completadas hoy, total, racha de días
> consecutivos con al menos 1 sesión."

**Paso 5 — Diseño final**
> "Aplicá el estilo Fungi: fondo pergamino con textura sutil de micelio,
> tarjetas redondeadas, botón principal en amanita-deep con texto cream, títulos
> Cooper Black. Que se vea cálido y orgánico, mobile-first."

**Paso 6 (opcional) — Toque que suma votos**
> "Agregá un botón 'Compartir mi micelio' que genere un PNG de la grilla con el
> logo Fungi y lo descargue, listo para postear."

**Paso 7 — Deploy**
> "Preparalo para deploy en Vercel (build estático). Dame los pasos."

---

## Checklist de entrega (antes de publicar en Platzi)
- [ ] Se puede iniciar una sesión y el timer corre de verdad.
- [ ] El hongo crece visiblemente con el tiempo.
- [ ] Abandonar marchita el hongo y no lo cuenta.
- [ ] Completar suma un hongo que persiste al recargar.
- [ ] Link público en Vercel funcionando.
- [ ] Repo en GitHub + video demo corto (30–60s).

---

## Texto para el comentario de Platzi (rellenar links)

> **Micelio 🍄 — mi versión de Forest**
> Cloné Forest, la app de enfoque donde plantás un árbol que crece mientras te
> concentrás. Mi versión lo reinterpreta con la identidad de mi marca Fungi™:
> plantás una espora que crece en un hongo durante cada sesión de enfoque, y
> cada sesión completada suma un hongo a tu "micelio", una red persistente que
> se expande con tu constancia. Si abandonás antes de tiempo, el hongo se
> marchita.
> **Agente usado:** Claude Code (dirigí el desarrollo paso a paso).
> **Mi mejora sobre la original:** en vez de un árbol solitario, un micelio
> persistente que crece con la racha, + carta compartible del jardín de hongos.
> 🔗 App: [link Vercel]
> 💻 Repo: [link GitHub]
> 🎥 Demo: [link video]
> ¡Cualquiera puede votar, sin suscripción!
