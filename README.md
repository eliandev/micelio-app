# Micelio 🍄

**Un timer de enfoque estilo _Forest_ con identidad Fungi™.**
En vez de plantar un árbol, plantás una **espora** que crece en un **hongo** mientras
te concentrás. Cada sesión completada suma un hongo a tu **micelio**: una red
persistente que se expande con tu constancia. Si abandonás antes de tiempo, el
hongo se marchita y no cuenta.

> Reto 8 (Vibecoders / Platzi) — clon funcional construido dirigiendo **Claude Code**.
> Autoría: **eliandev**.
>
> 🔗 **Probalo (sin cuenta):** https://micelio-app.vercel.app · 💻 **Repo:** https://github.com/eliandev/micelio-app

<p align="center">
  <img src="docs/screenshots/01-hero.png" width="32%" alt="Pantalla principal: elegí qué especie cultivar y arrancá el timer" />
  <img src="docs/screenshots/02-growing.png" width="32%" alt="El hongo creciendo mientras corre la sesión de enfoque" />
  <img src="docs/screenshots/03-harvest.png" width="32%" alt="Cosecha: el hongo completo, un dato real y el desbloqueo de una nueva especie" />
</p>
<p align="center"><sub><i>Elegí la especie → concentrate mientras crece → cosechá, aprendé un dato y desbloqueá especies nuevas.</i></sub></p>

---

## ✨ Qué hace

- ⏱️ **Timer de enfoque** con presets **25 / 5** min + duración **personalizada**. Play, pausa, reanudar, reset.
- 🍄 **Un hongo que crece de verdad** según el % de tiempo transcurrido: espora → el micelio se extiende → brote → la especie emerge del suelo a tamaño completo. No es decorativo: refleja tu avance.
- 🥀 **Penalización por abandono** (núcleo de Forest): si abandonás, el hongo se marchita y **no** se agrega al micelio.
- 🕸️ **Micelio persistente**: cada sesión completada suma un hongo a la grilla "Tu micelio", guardada en `localStorage` (sobrevive a recargas).
- 📊 **Contadores**: sesiones de hoy · total de hongos · racha de días consecutivos.

### Mi toque personal (mejoras sobre Forest)

- 🎨 **12 especies reales ilustradas a mano en SVG** (estilo guía de campo): Matamoscas, Champiñón, Enoki, Shiitake, Rebozuelo, Porcini, Colmenilla, Amatista, Melena de león, Cola de pavo, Reishi y Pedo de lobo. **Elegís cuál cultivar** en cada sesión.
- 🔓 **Colección estilo Pokédex**: las especies se desbloquean al sumar hongos cultivados. Las bloqueadas aparecen como siluetas misteriosas.
- 📖 **Guía de hongos educativa**: cada especie con su nombre científico, categoría (comestible / medicinal / tóxico) y un dato real y memorable — el panal de la colmenilla, el enoki que cambia de forma en la oscuridad, la *wood wide web* del micelio… Al cosechar, la app te enseña el dato de la especie que cultivaste.
- 🕸️ Una **red de micelio persistente** en vez de un árbol solitario, con fondo de hebras conectadas.
- 📸 **Carta compartible**: genera un **PNG** de tu colección (con las mismas ilustraciones) para postear en redes.
- Confirmación al abandonar (que además pausa el timer), chime suave al completar y esporas flotando mientras te concentrás.

### 📖 La Guía de hongos

Una enciclopedia viva que se llena a medida que cultivás. Cada especie trae su nombre
científico, su categoría y un dato real y memorable. Las que todavía no descubriste
aparecen como siluetas misteriosas que invitan a seguir enfocándote.

<p align="center">
  <img src="docs/screenshots/05-guide.png" width="70%" alt="Guía de hongos: tarjetas con ilustración, nombre científico, categoría y dato educativo; las bloqueadas son siluetas" />
</p>

### 🕸️ Tu micelio

Cada sesión completada suma un hongo a tu red persistente, con las hebras del micelio
conectándolos de fondo.

<p align="center">
  <img src="docs/screenshots/04-micelio.png" width="80%" alt="Grilla Tu micelio con los hongos cultivados conectados por hebras" />
</p>

---

## 🚀 Cómo correrlo

Requisitos: [Node.js](https://nodejs.org) 18+ (probado en Node 24).

```bash
npm install      # instalar dependencias (una vez)
npm run dev      # servidor de desarrollo → http://localhost:5173
npm run build    # build de producción en dist/
npm run preview  # previsualizar el build de producción
```

### Modo turbo (para el video/demo o QA)

Agregá `?turbo=N` a la URL y el timer corre N× más rápido, sin afectar el uso normal:

```
http://localhost:5173/?turbo=60     → una sesión de 25 min termina en ~25 s
```

Ideal para grabar el demo mostrando el hongo creciendo y el micelio sumando hongos.

---

## ☁️ Deploy (link público para votar)

**Opción A — la más simple (sin GitHub):**
1. `npm run build`
2. Entrá a [vercel.com/new](https://vercel.com/new) (o [app.netlify.com/drop](https://app.netlify.com/drop)).
3. Arrastrá la carpeta **`dist/`**. Listo, te da un link público.

**Opción B — recomendada (GitHub + deploys automáticos):**
1. Subí el repo a GitHub.
2. En [vercel.com/new](https://vercel.com/new) importá el repo.
3. Vercel detecta **Vite** solo. Config: Build Command `npm run build`, Output Directory `dist`.
4. Deploy. Cada push a `main` redepliega solo; abrí un preview con una rama antes de mergear.

---

## 🗂️ Estructura

```
src/
  main.jsx            # punto de entrada React
  App.jsx             # orquesta timer + micelio + especies + sonido
  index.css           # tokens de marca Fungi™ (editá acá los colores/tipos)
  App.css             # estilos de layout y componentes
  hooks/
    useTimer.js       # timer sin drift (con modo turbo)
    useMicelio.js     # persistencia en localStorage + racha
  lib/
    species.js        # ⭐ las 12 especies: arte SVG, datos educativos y desbloqueos
    date.js           # formato mm:ss y claves de día locales
    storage.js        # leer/guardar micelio y preferencias (migra datos viejos)
    sound.js          # chime al completar (Web Audio, sin archivos)
  components/
    Timer.jsx         # tarjeta principal (reloj, controles, dato al cosechar)
    Mushroom.jsx      # escenario de crecimiento (espora → brote → especie)
    SpeciesArt.jsx    # renderiza la ilustración de una especie a cualquier tamaño
    SpeciesPicker.jsx # selector "elegí qué cultivar" con desbloqueos
    Guide.jsx         # 📖 la Guía de hongos educativa
    Stats.jsx         # contadores hoy/total/racha
    MicelioGrid.jsx   # grilla "Tu micelio" + red de fondo
    ShareButton.jsx   # genera el PNG compartible (canvas + los mismos SVG)
docs/
  micelio-spec.md     # spec original del proyecto
```

Todos los colores y tipografías viven como variables CSS en `src/index.css`.

---

## 📝 Texto para publicar en Platzi

> **Micelio 🍄 — mi versión de Forest**
> Cloné Forest, la app de enfoque donde plantás un árbol que crece mientras te
> concentrás. Mi versión lo reinterpreta con la identidad de mi marca Fungi™:
> plantás una espora que crece en un hongo durante cada sesión, y cada sesión
> completada suma un hongo a tu "micelio", una red persistente que se expande con
> tu constancia. Si abandonás antes de tiempo, el hongo se marchita.
> **Autoría:** eliandev.
> **Agente usado:** Claude Code (dirigí el desarrollo paso a paso).
> **Mis mejoras:** 12 especies reales ilustradas que se desbloquean como colección
> (elegís cuál cultivar), una Guía de hongos educativa con datos reales de cada
> especie (¡la app te enseña micología mientras te concentrás!), y una carta PNG
> compartible de tu colección.
> 🔗 App: https://micelio-app.vercel.app · 💻 Repo: https://github.com/eliandev/micelio-app
> ¡Cualquiera puede votar, sin suscripción!

---

Hecho por **eliandev**, dirigiendo **Claude Code**. Clon de Forest con 💛 y muchos hongos.
