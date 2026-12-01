# 05 · Movimiento e interactividad

El movimiento del museo tiene tres piezas propias, sin librerías de animación:

| Pieza | Archivo | Qué hace |
| --- | --- | --- |
| **Motion** | `src/components/client/Motion.tsx` | Revela elementos al entrar en pantalla y escribe el avance del scroll de cada sección en la variable CSS `--p`. |
| **ScrollFX** | `src/components/client/ScrollFX.tsx` | Efectos que dependen de la **velocidad** del scroll (inclinarse, oscurecer, desplazar la imagen dentro del marco). |
| **SmoothScroll** | `src/components/client/SmoothScroll.tsx` | Scroll suave con Lenis y posición correcta al navegar. |

La idea central: **JavaScript solo calcula un número (`--p`, de 0 a 1) y el CSS decide qué mover con él.** Así casi todas las animaciones de las salas son CSS puro, fáciles de leer y de ajustar.

## Motion

Se monta una vez por página, **al final** del contenedor (`<Motion />`). Busca en el DOM y vuelve a buscar cuando llega contenido nuevo (streaming).

### 1. Revelados (una vez)

Estos elementos reciben la clase `is-in` cuando su borde superior entra en el 88 % de la pantalla (o si ya quedaron por encima, para que un scroll rápido no deje nada oculto):

| Clase / atributo | Efecto (definido en `components.css`) |
| --- | --- |
| `.mm-reveal` | Aparece subiendo y aclarándose. Con `style={{ "--i": n }}` se escalona. |
| `.mm-mask` | Una obra se descubre con una máscara de pincel. Va en el `className` de `Artwork`. |
| `[data-split]` | Lo pone `Split`: el título aparece palabra a palabra. |

Las clases de revelado solo actúan si el documento tiene la clase `.js` (la pone un script en `layout.tsx`): sin JavaScript, todo se ve.

### 2. Progreso: `data-progress` → `--p`

Cualquier elemento con `data-progress` recibe en cada fotograma la variable `--p` entre 0 y 1. El modo decide cuándo empieza y cuándo termina:

| Modo | `--p` va de 0 a 1… | Útil para |
| --- | --- | --- |
| `view` | desde que el elemento asoma por abajo hasta que sale por arriba | parallax suave, cosas que cambian mientras se ven |
| `read` | mientras cruza la franja de lectura (del 90 % al 35 % de la pantalla) | algo que se completa mientras lees el texto de al lado (la estatua que se recompone, la paleta que se colorea) |
| `exit` | desde que su borde superior toca el techo hasta que sale entero | la entrada que se aleja o se acerca al bajar |
| `pin` | mientras un contenedor alto recorre su hijo `position: sticky` | secciones ancladas: zoom, pasos, galerías horizontales |

Con `data-steps="3"`, además recibe `data-step="0" | "1" | "2"` según el tramo de avance (útil para mostrar un paso a la vez).

En modo `pin`, si dentro hay un elemento con `data-track`, también recibe `--overflow` = cuánto más ancho es el contenido que su caja (para desplazarlo de lado).

Con `prefers-reduced-motion`, Motion revela todo de entrada y no calcula `--p`: el CSS usa los valores por defecto de `var(--p, <valor>)`, que deben ser el **estado final o de reposo**.

### Recetas CSS con `--p`

Todas usan `clamp()` para convertir un tramo de `--p` en un valor de 0 a 1:

```css
/* k = 0 hasta p = 0,1 y 1 a partir de p = 0,6 */
.mi-seccion { --k: clamp(0, calc((var(--p, 1) - 0.1) / 0.5), 1); }

/* Parallax: sube 90 px a lo largo de la sección */
.obra { translate: 0 calc((0.5 - var(--p, 0.5)) * 90px); }

/* Aparecer en un tramo */
.texto { opacity: clamp(0, calc((var(--p, 1) - 0.6) * 5), 1); }

/* Zoom hacia un punto (la mano, la ventana pintada) */
.foto img { scale: calc(1 + var(--p, 0) * 1.5); transform-origin: var(--focus); }

/* Escalonar varios elementos con --i */
.cara { --f: clamp(0, calc((var(--p, 1) - 0.12 - var(--i) * 0.08) / 0.2), 1); opacity: calc(0.15 + var(--f) * 0.85); }

/* Dibujar una línea SVG (con pathLength="1") */
.linea { stroke-dasharray: 1 1; stroke-dashoffset: calc(1 - var(--k)); }

/* Galería horizontal anclada */
.fila { width: max-content; translate: calc(var(--p, 0) * -1 * var(--overflow, 0px)) 0; }
```

### Patrones de sección ya hechos

Copia el que necesites de la sala indicada:

| Patrón | Clases | Ejemplo | Cómo funciona |
| --- | --- | --- | --- |
| **Zoom anclado con tarjeta** | `cap-zoom`, `cap-zoom__sticky`, `cap-zoom__img`, `cap-zoom__card` | Caravaggio (Barroco), Seurat (Post-Imp.), Bruegel (Renacimiento), las manos (Rupestre), Boscoreale (Roma) | `data-progress="pin"` y `style={{ "--focus": "21% 38%" }}`. La obra se amplía hacia el foco y la tarjeta de texto aparece. 260 svh de alto. |
| **Pasos anclados** | p. ej. `go-walls`, `gr-vases`, `bh-mondrian`, `ren-pin` | Gótico (corte de iglesia), Grecia (vasijas), Bauhaus (Mondrian), Renacimiento (líneas de fuga) | `data-progress="pin" data-steps="3"`. CSS: `[data-step="1"] .paso:nth-child(2) { opacity: 1 }`. Lista de pasos que se encienden a la vez. |
| **Galería horizontal** | `imp-modern`, `eg-papyrus` | Impresionismo (vida moderna), Egipto (papiro) | Sección con `height: calc(100svh + var(--overflow))`, hijo sticky, `data-track` con la fila dentro. |
| **Se completa al leer** | `eg-statue` + `eg-shards`, `rp-palette`, `bh-quiz`, `ro-face` | Egipto (estatua en 35 fragmentos), Rupestre (paleta), Bauhaus (cuestionario), Roma (rostros) | `data-progress="read"` en la pieza junto al texto. |
| **Luz que recorre** | `rp-torch` | Rupestre (Lascaux) | Pin + máscara radial `mask: radial-gradient(circle var(--rad) at var(--tx) var(--ty), …)`; la posición sale de `--p` y el radio tiembla con `@property --rad`. **Un círculo no admite radio en %**: usa longitudes (`vmax`). |
| **Disolverse una en otra** | `bh-dissolve` | Bauhaus (Murnau → Improvisación) | Dos imágenes superpuestas; la de arriba baja su opacidad y se desenfoca con `--p` (`read`). |
| **Pila que se cuelga en fila** | `imp-wall` | Impresionismo (almiares) | Pin; las telas pasan de apiladas a una fila con `translate` y `scale` calculados con `--k` y `--i`. |
| **Registros que se leen** | `eg-registers` | Egipto (cosecha de Menna) | `view`; dos bandas que atenúan la mitad no activa. |

Reglas de las secciones ancladas:

- En móvil (`max-width: 1023px`) y con movimiento reducido **se desanclan**: `height: auto`, el sticky pasa a `static` y se muestra todo (todos los pasos, la imagen entera).
- Mide que el contenido quepa en 900 px de alto a 1440 px de ancho: título, texto e imagen.
- No metas dos secciones ancladas seguidas sin una sección normal en medio.

## ScrollFX (velocidad)

Atributo `data-fx` en el elemento:

| Valor | Efecto |
| --- | --- |
| `lean` | Se inclina hacia donde vas al hacer scroll rápido (la cinta de nombres de época del índice). |
| `vignette` | Se oscurece al bajar rápido y vuelve la calma al parar (la viñeta de vela del Barroco). |
| `drift` | La imagen se desplaza dentro de su marco (las puertas entre salas, el pie de página). |

Se aplica a cada elemento directamente (no a la raíz), y no se monta con movimiento reducido.

## SmoothScroll y navegación

`SmoothScroll` vive en el layout y crea Lenis (desactivado en táctil y con movimiento reducido). Como Lenis sobrevive a la navegación y guarda su propia posición, el componente se encarga de:

- **Entrar desde un enlace → la página empieza arriba.** Lenis se detiene en el clic, y durante 0,7 s se mantiene la página arriba mientras llega por partes (salvo que el visitante ya esté haciendo scroll).
- **Atrás/adelante → vuelve a la altura guardada** (en `sessionStorage`). La decisión se toma un fotograma después, porque Next cambia de página dentro del propio evento `popstate`.
- **`#ancla` → la deja al navegador.**
- `history.scrollRestoration = "manual"` y `overflow-anchor: none` en `html`.

Si tocas este archivo, prueba: bajar con la rueda, hacer clic en una sala mientras el scroll aún se desliza, «atrás», «adelante» y un enlace con ancla.

## Efectos de cliente reutilizables

| Componente | Uso | Notas |
| --- | --- | --- |
| `PaintingLight` | Overlay de `Artwork`: la obra se reilumina con una luz cálida que sigue al puntero y vuelve a su punto de reposo (`rest`). | WebGL2 (`lib/relight.ts`). Pensado para **salas oscuras** (Barroco, leones de Chauvet). En fondos claros deja la obra casi negra: usa `PointerSheen`. |
| `PointerSheen` | Overlay: brillo suave que sigue al puntero (mármol, bustos). | CSS puro. Grecia, Roma. |
| `DotsCanvas` | Overlay: la obra en puntos de color. `mode="resolve"` (se resuelve al cargar) o `mode="scroll"` (se descompone con `--p`). | WebGL2. Post-Impresionismo. |
| `SprayReveal` | Overlay: la obra aparece como pigmento soplado desde un punto. | Canvas 2D. Entrada de Rupestre. |
| `RouteLine` | Hilo que une los elementos `[data-stop]` de su contenedor y se dibuja con `--p`. | SVG. Portada y recorrido. |
| `HeroTorch`, `HeroRelief` | Linterna y relieve de la portada. | WebGL2. |

## Laboratorios

| Sala | Componente | Técnica | Idea que hace visible |
| --- | --- | --- | --- |
| Rupestre | `CandleLab` sobre el bisonte de Altamira | WebGL2 (`relight.ts`, con llama) | La luz baja y temblorosa da volumen a la pintura sobre la roca. |
| Mesopotamia | `CylinderSealLab` | CSS (recortes de una foto del Met) | Un sello cilíndrico que rueda sobre la arcilla repite su escena vuelta tras vuelta: la primera imagen reproducible. |
| Egipto | `CanonLab` | SVG sobre la imagen recortada | Cada parte del cuerpo en su vista más clara; cuadrícula de 18 cuadros medida sobre Menna. |
| Olmeca y maya | `VaseUnrollLab` | Canvas 2D (cilindro proyectado + despliegue del Met) | Un vaso cilíndrico maya se lee girándolo; el despliegue arqueológico extiende la escena continua. |
| Grecia | `ContrappostoLab` | SVG generado con trigonometría | Al pasar el peso a una pierna, cadera y hombros se inclinan en sentidos opuestos. |
| Roma | `MosaicLab` | Canvas 2D | Un retrato pintado convertido en teselas; el tamaño cambia el detalle y el trabajo. |
| Arte islámico | `GeometryStarLab` | SVG (geometría euclídea) | Construir un patrón de estrella de 8, 10 o 12 puntas solo con compás y regla y repetirlo en mosaico. |
| Gótico | `GlassLab` | CSS (`--t` y `--e`) | La luz del rosetón cae en el suelo y se mueve con la hora. |
| Renacimiento | `PerspectiveLab` | SVG | Una habitación construida desde el punto de fuga (método de Alberti). |
| Barroco | `CandleLab` sobre el bodegón de Heda | WebGL2 | El claroscuro: la luz de una vela que mueves. |
| Impresionismo | `MagnifierLab` | CSS (fondo ampliado en un círculo) | Las pinceladas sueltas de los nenúfares de Monet. |
| Post-Impresionismo | `PointillismLab` | WebGL2 | La mezcla óptica de los puntos de Seurat. |
| Bauhaus | `GridLab` | SVG + estado de React | Componer con primarios y ver la balanza del color (equilibrio sin simetría). |

### Cómo hacer un laboratorio nuevo

1. **Archivo** `src/components/client/<Nombre>Lab.tsx` con `"use client"`.
2. **Props solo serializables**: textos ya traducidos (`label`, `hint`, nombres de controles) y datos de obra (`labPainting(slug, lang)`). Los textos viven en la cápsula, nunca dentro del componente.
3. **Estructura** que encaja con los estilos comunes:
   ```tsx
   <>
     <div className="mm-lab__stage …" role="img" aria-label={label}>  {/* o role="group" si hay controles dentro */}
       …lienzo, svg o imagen…
     </div>
     <div className="mm-lab__foot">
       <p className="mm-lab__hint">{hint}</p>
       <div className="mm-lab__controls">
         <label className="mm-range">{sizeLabel}<input type="range" … /></label>
       </div>
     </div>
     <p className="mm-credit cl-credit">{painting.credit}</p>
   </>
   ```
   La sala lo envuelve en `<div className="mm-lab cap-lab__lab mm-reveal">` con su `mm-lab__head`.
4. **Que se mueva solo una vez al aparecer** (con `IntersectionObserver`): el sol recorre la mañana, la figura hace el gesto, las teselas se colocan. Así el visitante entiende qué puede tocar. Si el visitante toca, se cancela la demostración.
5. **Teclado**: todo lo que se arrastra se puede mover con las flechas (y Mayús para pasos largos); los botones son `<button>` reales; los grupos de opciones, `role="radiogroup"` con `aria-checked`.
6. **Táctil**: `touch-action: none` solo en el área que se arrastra; pulsar y mantener también funciona (`pointerdown`/`pointerup`).
7. **Movimiento reducido**: sin demostraciones automáticas ni animaciones continuas; el laboratorio sigue funcionando a mano.
8. **Sin WebGL2**: muestra la obra original (y un aviso si hace falta). Nunca un recuadro vacío.
9. **Rendimiento**: anima con `requestAnimationFrame` solo mientras el laboratorio se ve (`IntersectionObserver`); usa `ResizeObserver` para el tamaño del lienzo y limita `devicePixelRatio` a 2.
10. **Cabe en pantalla**: el laboratorio entero (cabecera, escenario y controles) no debe superar unos 850 px de alto a 1440×900. Si la obra es muy vertical, recórtala (como el retrato del mosaico, a 4:5).
11. **Lint de React**: la regla `react-hooks/set-state-in-effect` prohíbe `setState` directo dentro de `useEffect`. Si lees un dato externo una vez (por ejemplo, `localStorage`), justifícalo con un comentario `eslint-disable-next-line` como en `JourneyProgress.tsx`, o mueve el cálculo a un evento.

### WebGL2: el motor de luz

`src/lib/relight.ts` exporta `createRelight(canvas, opciones)`:

```ts
const r = createRelight(canvas, {
  src,                 // imagen (≥ 1280 px)
  focus: "50% 50%",    // encuadre tipo cover
  relief: 3.2,         // fuerza del relieve calculado a partir de la luminancia
  ambient: 0.05,       // luz de fondo
  floor: 0.4,          // luz mínima
  gain: 2.1,           // intensidad de la luz
  flame: true,         // dibuja la vela con llama y cera
  onReady: () => {},
});
r.setLight(x, y, radio); // en píxeles del canvas
r.draw(tiempo, intro);   // intro de 0 a 1 para el encendido
r.resize(); r.destroy();
```

Devuelve `null` si no hay WebGL2: el componente debe dejar visible la imagen.
