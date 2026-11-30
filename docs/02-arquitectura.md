# 02 · Arquitectura

## Stack

| Pieza | Versión | Notas |
| --- | --- | --- |
| Next.js | 16.4 (App Router) | Con `cacheComponents: true`. Usa `src/proxy.ts` (en Next 16 sustituye a `middleware.ts`). |
| React | 19.3 | Componentes de servidor por defecto; los interactivos llevan `"use client"`. |
| TypeScript | 5 | Estricto. Los tipos de `PageProps<"/[lang]/...">` los genera Next al compilar o arrancar `dev`. |
| Tailwind CSS | 4.3 | Solo como capa de utilidades conectada a los tokens (`@theme inline` en `globals.css`). Casi todo el estilo está en CSS propio. |
| Lenis | 1.3 | Scroll suave. Ver [`05-movimiento-e-interactividad.md`](05-movimiento-e-interactividad.md). |
| sharp | 0.35 (dev) | Solo para el script de obras. |
| pnpm | 10 | Gestor de paquetes. |

No hay librerías de animación, 3D ni componentes. El WebGL2 está escrito a mano.

> **Ojo con Next 16.** El archivo `AGENTS.md` lo recuerda: esta versión cambia APIs y convenciones respecto a lo que suelen conocer los modelos. Ante la duda, lee la guía en `node_modules/next/dist/docs/`.

## Estructura de carpetas

```
web/                                  ← raíz del repositorio
├─ AGENTS.md                          instrucciones para agentes (las regenera next dev en parte)
├─ README.md · LICENSE · LICENSE-CONTENT.md
├─ docs/                              esta documentación
├─ .claude/skills/nueva-sala/         skill del proyecto para crear salas (ver 06)
├─ content/works.source.json          LISTA DE OBRAS (la editas tú)
├─ scripts/
│  ├─ fetch-works.mjs                 descarga, verifica licencia y optimiza (pnpm works)
│  └─ find-works.mjs                  busca candidatas en las APIs (pnpm works:find)
├─ public/works/                      imágenes generadas: <slug>-<ancho>.webp
└─ src/
   ├─ proxy.ts                        idioma por defecto y traducción de rutas
   ├─ app/
   │  ├─ globals.css                  importa tokens, componentes, site, landing y lenis
   │  ├─ fonts.ts · fonts/            tipografías locales (next/font/local)
   │  └─ [lang]/
   │     ├─ layout.tsx                <html>, fuentes, SmoothScroll
   │     ├─ page.tsx                  portada
   │     ├─ movements/page.tsx        índice de movimientos
   │     ├─ movements/[slug]/page.tsx  TODAS las salas (registro de cápsulas)
   │     ├─ journey/page.tsx          recorrido
   │     └─ artists/page.tsx          artistas
   ├─ i18n/
   │  ├─ config.ts                    idiomas, rutas traducidas, href()
   │  ├─ get-dictionary.ts
   │  └─ dictionaries/es.ts · en.ts   textos de páginas (no de salas)
   ├─ content/
   │  ├─ movements.ts                 los 26 movimientos y las 6 épocas
   │  ├─ routes.ts                    las rutas (orden de salas)
   │  ├─ artists.ts                   fichas de artistas
   │  ├─ works.json                   GENERADO por pnpm works (no editar a mano)
   │  └─ capsules/<id>.ts             textos de cada sala, ES y EN
   ├─ lib/
   │  ├─ works.ts                     getWork(slug), labPainting(slug, lang)
   │  └─ relight.ts                   motor WebGL2 de luz (vela, antorcha)
   ├─ components/
   │  ├─ Artwork.tsx                  una obra con su marco, color de espera y crédito
   │  ├─ Split.tsx                    títulos que se revelan palabra a palabra
   │  ├─ Ticket.tsx · Footer.tsx · Rich.tsx
   │  ├─ landing/sections.tsx         secciones de la portada
   │  ├─ capsule/<Nombre>Capsule.tsx  una por sala
   │  └─ client/                      todo lo que corre en el navegador
   │     ├─ Motion.tsx                motor de scroll (revelados, --p, pasos)
   │     ├─ ScrollFX.tsx              efectos por velocidad de scroll
   │     ├─ SmoothScroll.tsx          Lenis + posición al navegar
   │     ├─ SiteHeader.tsx · EraNav.tsx · RouteLine.tsx · VisitMark.tsx · JourneyProgress.tsx
   │     ├─ *Lab.tsx                  laboratorios
   │     └─ PaintingLight · DotsCanvas · SprayReveal · PointerSheen · HeroTorch · HeroRelief
   └─ styles/
      ├─ tokens.css                   colores por tema y variables base
      ├─ components.css               fuentes, texturas y cursores por tema; componentes base (mm-*)
      ├─ site.css                     cabecera, botones, laboratorios genéricos (mm-lab)
      ├─ landing.css · movements.css · journey.css · artists.css
      ├─ capsule.css                  piezas comunes de las salas (cap-*)
      └─ <id>.css                     estilos propios de cada sala (rupestre.css, egipto.css…)
```

Fuera del repositorio, en `C:\art`, hay material de trabajo que **no se sube**: `.claude/skills` (las skills de diseño), `museo-mundi-system-design/` (el sistema de diseño original de Claude Design, ya portado a `src/styles`), `docs/prompt-claude-design.md` y `ref/` (capturas de referencia de otros museos, con derechos).

## Idiomas y rutas

- Idiomas: `es` (por defecto) y `en`, en `src/i18n/config.ts`.
- Las carpetas de `app/[lang]` usan el **segmento en inglés** (`movements`, `artists`, `journey`, `about`).
- `src/proxy.ts`:
  - `/` → redirige a `/es` o `/en` según `Accept-Language`.
  - `/es/movimientos` → **reescribe** por dentro a `/es/movements` (la URL visible sigue en español).
  - `/es/movements` o `/en/movimientos` → **redirige** al segmento correcto del idioma.
- Para enlazar, usa siempre `href(lang, "movements")` → `/es/movimientos` o `/en/movements`. Una sala: `` `${href(lang, "movements")}/${m.slug[lang]}` ``.
- Cada movimiento tiene su slug en los dos idiomas (`arte-rupestre` / `cave-art`).
- El selector ES/EN de la cabecera recibe `alternates` con la URL equivalente en el otro idioma (las salas lo pasan desde `movements/[slug]/page.tsx`).

Textos:

- Textos de **páginas** (portada, índice, recorrido, artistas, pie): `src/i18n/dictionaries/es.ts` y `en.ts`. El tipo `Dictionary` se deriva de `es.ts`, así que TypeScript avisa si a `en.ts` le falta algo.
- Textos de **salas**: cada cápsula en `src/content/capsules/<id>.ts`, con objetos `{ es, en }`.
- Pueden llevar `<em>` para la cursiva; se renderizan con `Split` (títulos) o `dangerouslySetInnerHTML` (párrafos). No metas otro HTML.

## Modelo de datos

### Movimiento (`src/content/movements.ts`)

```ts
type Movement = {
  id: string;            // "rupestre", "egipto"… también es el id de la cápsula y del tema
  slug: { es; en };      // segmento de URL en cada idioma
  name: { es; en };
  dates: { es; en };     // "c. 1140 – 1400"
  start: number;         // año de inicio (negativo = a. C.); ordena el índice
  era: EraId;            // prehistoria | antiguedad | medieval | moderna | xix | xx
  line: { es; en };      // una frase que resume el movimiento
  work?: string;         // obra que lo representa en índices (slug de works.json)
  status: "open" | "soon";
  theme?: Epoch;         // tema de época; obligatorio si está abierto
  lab?: { es; en };      // nombre del laboratorio
};
```

- `eras` define las seis épocas del índice, cada una con una obra ancha de «umbral» (`door`) y su encuadre (`focus`).
- `movementByTheme(theme)` y `movementBySlug(lang, slug)` son los buscadores.
- `Epoch` es la lista de temas que existen; al crear uno nuevo hay que añadirlo aquí.

### Rutas (`src/content/routes.ts`)

```ts
export const route1 = ["renacimiento", "barroco", "impresionismo", "postimpresionismo", "bauhaus"];
export const route2 = ["rupestre", "egipto", "grecia", "roma", "gotico"];
```

Las salas calculan su número de parada con `routeN.indexOf(self.id) + 1` (sello romano del ticket). La página de recorrido dibuja las dos rutas.

### Obra (`src/content/works.json`, generado)

```ts
type Work = {
  slug; title: { es; en }; artist: { es; en }; date: { es; en };
  museum: string;                 // "The Met", "Art Institute of Chicago", o lo que fije la fuente
  photographer?: string;          // solo fotos de Commons
  url: string;                    // ficha original
  license: "CC0" | "Dominio público";
  color: string;                  // color dominante, de espera mientras carga
  ratio: number;                  // ancho / alto
  focus: string;                  // object-position por defecto ("50% 30%")
  sizes: { src; width; height }[]; // 640, 1280, 2000 y opcionalmente 2800
};
```

Se lee con `getWork(slug)`. Para laboratorios, `labPainting(slug, lang)` devuelve `{ src, srcSet, ratio, color, alt, credit }` con una imagen de al menos 1280 px. Cómo se generan: [`03-obras-e-imagenes.md`](03-obras-e-imagenes.md).

### Cápsula (`src/content/capsules/<id>.ts`)

Un objeto con una clave por sección: `hero`, las secciones propias de la sala, `lab`, `next` y `ticket`. No hay un tipo común estricto, porque cada sala tiene sus secciones; se sigue el mismo esqueleto (ver [`04-crear-una-sala.md`](04-crear-una-sala.md)).

### Progreso del visitante

`VisitMark` (en el ticket) guarda en `localStorage["mm:progress"]`:

```json
{ "v": 1, "visited": ["rupestre", "egipto"], "tickets": { "rupestre": "2026-11-30" } }
```

`JourneyProgress` lo lee en `/recorrido` para marcar paradas visitadas. Si el navegador no deja guardar, todo funciona igual, sin marcas.

`SmoothScroll` guarda además en `sessionStorage["mm:scroll:<ruta>"]` la altura de cada página para volver a ella con «atrás».

## Páginas y composición

Todas las páginas siguen el mismo patrón:

```tsx
<div className="mm-page">           {/* en salas: "mm-page mm-textured cap" + data-theme */}
  <SiteHeader lang={lang} t={d.nav} />
  <main id="contenido"> … </main>
  <Footer lang={lang} mark={{ work: "slug-de-obra", focus: "50% 40%" }} />
  <Motion />                         {/* SIEMPRE al final: activa revelados y --p */}
  <ScrollFX />
</div>
```

- `Motion` va al final porque busca en el DOM los elementos con `data-progress`, `.mm-reveal`, etc. (y vuelve a buscar cuando llega contenido por streaming).
- El pie de página muestra un rectángulo largo de una pintura con «Museo Mundi» encima. **Cada página usa una pintura distinta** (la portada, Hokusai; el índice, Seurat; cada sala la suya en el registro de cápsulas).

### La página de salas (`app/[lang]/movements/[slug]/page.tsx`)

Una sola ruta dinámica sirve todas las salas:

1. El mapa `capsules` asocia cada `id` de movimiento con su componente, su frase para la meta descripción y su pintura de pie.
2. `generateStaticParams` genera estáticas todas las salas registradas, en los dos idiomas.
3. La lectura de `params` va dentro de `<Suspense>` (con `cacheComponents`, Next exige no acceder a datos dinámicos fuera de un Suspense).
4. El contenedor lleva `data-theme={m.theme}` y la clase `cap`: de ahí salen la paleta y la tipografía de la sala.
5. Aquí se importan los CSS de cada sala (`import "@/styles/egipto.css"`).

> **Importante:** los CSS por ruta se importan **desde la página**, no con `@import` en `globals.css`: Turbopack en desarrollo ignoró un `@import` nuevo añadido allí.

## Estilos y temas

### Capas

1. **`tokens.css`**: variables de color por tema (`--bg`, `--surface`, `--surface-raised`, `--ink`, `--ink-muted`, `--border`, `--border-strong`, `--accent`, `--accent-edge`, `--on-accent`, `--accent-ink`, `--highlight`, `--media`, `--focus`, `--paper`, `--shadow-object`…), espaciado (`--space-1` … `--space-10`), duraciones, curvas (`--ease-museum`, `--ease-curtain`) y familias (`--font-display`, `--font-sans`, `--font-renacimiento`…).
2. **`components.css`**: por tema, `--font-epoch`, peso, estilo y tracking del título de época, `--texture` (ruido SVG) y `--cursor`; y los componentes base `mm-*` (media, cartela, crédito, botones, etc.).
3. **`site.css`**: cabecera, botones (`mm-btn--primary|secondary|text`), estructura de laboratorio (`mm-lab`, `mm-lab__head`, `mm-lab__stage`, `mm-lab__foot`, `mm-range`).
4. **`capsule.css`**: piezas comunes de sala (`cap-hero`, `cap-split`, `cap-zoom`, `cap-lab`, `cap-latour`, `cap-others`, `cap-next`, `cap-door`, `cap-ticket`…).
5. **`<id>.css`**: lo propio de cada sala, con un prefijo de dos letras (`rp-` rupestre, `eg-` Egipto, `gr-` Grecia, `ro-` Roma, `go-` Gótico, `ren-` Renacimiento, `imp-` Impresionismo, `bh-` Bauhaus).

### Temas que existen

| Tema | Fondo | Título de época | Carácter |
| --- | --- | --- | --- |
| *(base)* | crema | Newsreader | portada, índice, páginas generales; modo oscuro automático |
| `rupestre` | piedra casi negra | Newsreader ligera | ocre y hematites, textura de roca |
| `egipto` | papiro | Newsreader seminegrita | azul egipcio, ocre rojo, oro |
| `grecia` | mármol | Cormorant seminegrita | terracota de vasija |
| `roma` | yeso cálido | Bodoni recta | rojo pompeyano |
| `gotico` | azul noche | IM Fell | rubí, cobalto y oro |
| `renacimiento` | pergamino | Cormorant | azul lapislázuli |
| `barroco` | negro cálido | IM Fell | luz de vela |
| `impresionismo` | blanco luminoso | Bodoni cursiva | violetas y azules |
| `postimpresionismo` | amarillo pálido | Fraunces | complementarios |
| `bauhaus` | blanco roto | Jost | rojo, amarillo, azul y negro |

Si el tema de una sala es oscuro, en su CSS se añade también:

```css
html:has(.cap[data-theme="gotico"]) { background: #0f111c; color-scheme: dark; }
```

para que el fondo del documento (al hacer rebote de scroll o fuera del contenedor) coincida.

### Reglas

- Usa siempre tokens (`var(--accent)`), no colores sueltos, salvo para piezas que representan materiales reales (pigmentos, vidrio).
- Unidades de contenedor (`cqi`) para tipografías fluidas dentro de `mm-wrap`.
- Las sombras de obra usan `var(--shadow-object)`.
- Sin `transition: all`; anima `transform`/`translate`/`scale`/`opacity`/`filter`/`clip-path`.

## Componentes base

### `Artwork`

```tsx
<Artwork
  slug="menna-caza"
  lang={lang}
  sizes="(min-width: 1024px) 50vw, 92vw"   // atributo sizes del <img>
  ratio="4 / 3"                            // opcional; por defecto la proporción de la obra; "auto" = llena su caja
  focus="30% 45%"                          // object-position propio
  zoom={2.6}                               // acercamiento a un detalle (con focus)
  caption="credit"                         // "cartela" | "credit" | "none"
  priority                                 // eager + fetchpriority high (solo en la entrada)
  className="mm-mask"                      // revelado con máscara al entrar en pantalla
  mediaClassName="…"                       // clase en el marco .mm-media
  overlay={<PaintingLight … />}            // capa dentro del mismo marco (canvas, brillo…)
/>
```

### `Split`

Título que se revela palabra a palabra al entrar en pantalla. Acepta `<em>`:

```tsx
<Split as="h2" id="cap-lab" html={c.lab.title[lang]} className="mm-epoch-title mm-l" />
```

### `Ticket`

```tsx
<Ticket lang={lang} theme="egipto" number="0202" work="menna-caza" kicker="Sala del Antiguo Egipto"
        title="Antiguo Egipto" line="…" stamp="II" className="cap-ticket__ticket"
        date={<VisitMark movement="egipto" lang={lang} savedLabel="…" />} />
```

Número: `000N` en la ruta 1 y `020N` en la ruta 2.
