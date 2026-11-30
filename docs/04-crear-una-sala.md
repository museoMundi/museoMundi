# 04 · Crear una sala nueva

Receta completa, en el orden en que la hicimos para las diez salas abiertas. Una sala bien hecha lleva: una entrada animada, 3–4 secciones con animaciones que explican, un laboratorio interactivo, la puerta a la siguiente sala y el ticket.

Usa como modelo la sala más parecida a la que vas a hacer:

| Si tu sala es… | Mira |
| --- | --- |
| Oscura, de luz | `BaroqueCapsule` (vela WebGL), `CaveCapsule` (antorcha, pigmento soplado), `GothicCapsule` (vidriera) |
| Clara, de pintura | `ImpressionismCapsule`, `PostImpCapsule`, `RenaissanceCapsule` |
| De escultura u objetos | `GreeceCapsule` (contrapposto), `EgyptCapsule` (fragmentos, canon), `RomeCapsule` (bustos, mosaico) |
| Abstracta, gráfica | `BauhausCapsule` (retícula) |

## 1. Elegir el movimiento y la idea

1. Abre `src/content/movements.ts` y elige uno con `status: "soon"`.
2. Define en una frase **qué tiene que entender el visitante** (por ejemplo, «el Barroco: la luz que sale de la oscuridad y emociona»).
3. Decide **qué se puede tocar**: el laboratorio debe hacer visible esa idea. Ejemplos de lo ya hecho:
   - Renacimiento → mover el punto de fuga de una habitación.
   - Barroco → mover una vela sobre un bodegón.
   - Impresionismo → pasar una lupa sobre los nenúfares.
   - Post-Impresionismo → cambiar el tamaño de los puntos de Seurat.
   - Bauhaus → componer con la retícula y ver la balanza del color.
   - Rupestre → mover una antorcha sobre el bisonte de Altamira.
   - Egipto → marcar las vistas del cuerpo y activar la cuadrícula de 18 cuadros.
   - Grecia → pasar el peso a una pierna (contrapposto).
   - Roma → convertir un retrato en mosaico.
   - Gótico → mover el sol y ver la luz de la vidriera en el suelo.
4. Comprueba que hay **obras de dominio público suficientes** (ver [`03-obras-e-imagenes.md`](03-obras-e-imagenes.md)). Si no las hay, elige otro movimiento.

## 2. Investigar y escribir los textos

Crea `src/content/capsules/<id>.ts` (el `id` es el del movimiento). Esqueleto:

```ts
import type { Locale } from "@/i18n/config";

/** Cápsula de <Movimiento>: 3 a 5 minutos de lectura, en orden. */
type L = Record<Locale, string>;

export const <id> = {
  readingMinutes: 5,
  hero: {
    work: "slug-de-la-obra",
    line: { es: "Una frase que resume la sala.", en: "…" },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · De dónde viene. */
  before: {
    title: { es: "Antes, el fondo era de <em>oro</em>.", en: "Before, the background was <em>gold</em>." },
    work: "…",
    paragraphs: [{ es: "…", en: "…" }, { es: "…", en: "…" }] as L[],
  },

  /** II · La idea central (con su animación). */
  // …una o dos secciones más, cada una con title + paragraphs (+ work, zoomFocus, steps…)

  /** El laboratorio. */
  lab: {
    title: { es: "…<em>…</em>.", en: "…" },
    intro: { es: "Qué vas a hacer y qué vas a ver.", en: "…" },
    labTitle: { es: "Nombre del laboratorio", en: "…" },
    label: { es: "Laboratorio: descripción para lectores de pantalla", en: "…" },
    hint: { es: "Cómo se usa, incluido el teclado.", en: "…" },
  },

  /** Lo que viene. */
  next: {
    title: { es: "Lo que viene <em>después</em>.", en: "What comes <em>next</em>." },
    text: { es: "…", en: "…" },
    stopLabel: { es: "Próxima parada, en preparación", en: "Next stop, in preparation" },
    stopOpen: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** El ticket. */
  ticket: {
    title: { es: "Has recorrido la sala de <em>…</em>.", en: "You have walked through the <em>…</em> room." },
    text: { es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.", en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails." },
    kicker: { es: "Sala de …", en: "… room" },
    line: { es: "…", en: "…" },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
```

Reglas de escritura: ver «Cómo se escribe una sala» en [`01-proyecto.md`](01-proyecto.md). Cada dato debe estar comprobado; si un texto describe una obra, tiene que ser verdad *de esa obra* (por ejemplo, no digas «en rojo» si la cuadrícula del boceto no es roja).

## 3. Buscar y descargar las obras

Necesitas, como mínimo: la obra de la entrada, una o dos por sección, la del laboratorio, la del pie de página (distinta a las de las otras páginas) y la que representa al movimiento en el índice (`work` en `movements.ts`).

```bash
pnpm works:find met "…" --dept 11
# añade las elegidas a content/works.source.json
pnpm works
```

## 4. Crear el tema de época

Tres sitios:

**a) `src/styles/tokens.css`**, antes de `[data-theme="renacimiento"]`:

```css
[data-theme="<id>"] {
  --bg: #…; --surface: #…; --surface-raised: #…;
  --ink: #…; --ink-muted: #…;
  --border: #…; --border-strong: #…;
  --accent: #…; --accent-edge: #…; --on-accent: #…; --accent-ink: #…;
  --highlight: #…; --highlight-2: #…; --stone: #…; --media: #…;
  --focus: #…; --scrim: #…cc; --paper: #…;
  /* en temas oscuros: */ --shadow-object: 0 1px 2px #00000080, 0 18px 40px -18px #000000cc;
}
```

Comprueba el contraste: `--ink` y `--ink-muted` sobre `--bg` deben superar 4.5:1, y `--accent-ink` también si se usa en texto.

**b) `src/styles/components.css`**, antes de `[data-theme="renacimiento"] {`:

```css
[data-theme="<id>"] {
  --font-epoch: var(--font-…); --epoch-weight: …; --epoch-style: normal; --epoch-tracking: -0.01em;
  --texture: url("data:image/svg+xml,…feTurbulence…"); --texture-opacity: .2; --texture-blend: multiply; /* screen si es oscuro */
  --cursor: url("data:image/svg+xml,…") 12 12, auto;
}
```

Fuentes disponibles: `--font-display` (Newsreader), `--font-renacimiento` (Cormorant), `--font-barroco` (IM Fell), `--font-impresionismo` (Bodoni), `--font-postimpresionismo` (Fraunces), `--font-bauhaus` (Jost). Para añadir otra, ponla en `src/app/fonts/` (woff2, licencia OFL) y regístrala en `src/app/fonts.ts`.

**c) `src/content/movements.ts`**: añade el id al tipo `Epoch`.

## 5. Crear el componente de la sala

`src/components/capsule/<Nombre>Capsule.tsx`. Es un **componente de servidor**: compone secciones con las piezas comunes y mete los componentes de cliente (laboratorio, efectos) donde haga falta.

Estructura típica (resumida de las salas reales):

```tsx
import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { <id> as c } from "@/content/capsules/<id>";
import { movements } from "@/content/movements";
import { route2 } from "@/content/routes";
import { getWork, labPainting } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { VisitMark } from "@/components/client/VisitMark";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;
const Paras = ({ list, lang }: { list: Record<Locale, string>[]; lang: Locale }) => (
  <>{list.map((p, i) => <p key={i} className="mm-reveal" style={v({ "--i": i })} dangerouslySetInnerHTML={{ __html: p[lang] }} />)}</>
);
const ROMAN = ["I", "II", "III", "IV", "V"];

export function <Nombre>Capsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "<id>")!;
  const next = movements.find((m) => m.id === "<siguiente>")!;
  const stop = route2.indexOf(self.id) + 1;

  return (
    <>
      {/* Entrada */}
      <header className="cap-hero">
        <div className="mm-wrap cap-hero__grid">
          <div className="cap-hero__text">
            <Link className="cap-back" href={href(lang, "movements")}><span aria-hidden="true">←</span> {c.hero.back[lang]}</Link>
            <p className="cap-hero__dates">{self.dates[lang]}</p>
            <h1 className="mm-epoch-title cap-hero__title">{self.name[lang]}</h1>   {/* + cap-hero__title--long si el nombre es largo */}
            <p className="cap-hero__line">{c.hero.line[lang]}</p>
            <p className="cap-hero__meta">{c.readingMinutes} {c.hero.reading[lang]} <span aria-hidden="true">/</span> {lang === "es" ? "Laboratorio" : "Lab"}: <em>{self.lab?.[lang]}</em></p>
          </div>
          <div className="cap-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 45vw, 90vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* Sección texto + obra */}
      <section className="cap-latour" aria-labelledby="cap-before">
        <div className="mm-wrap cap-split">                   {/* cap-split--r invierte los lados */}
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <div className="cap-latour__art" data-progress="view">  {/* sube y baja suave con el scroll */}
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 44vw, 90vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* …secciones con animación: zoom anclado, pasos, galería horizontal… (ver 05) */}

      {/* Laboratorio */}
      <section className="cap-lab" aria-labelledby="cap-lab">
        <div className="mm-wrap cap-lab__grid">
          <div className="cap-lab__text">
            <Split as="h2" id="cap-lab" html={c.lab.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.lab.intro[lang]}</p>
          </div>
          <div className="mm-lab cap-lab__lab mm-reveal">
            <div className="mm-lab__head"><h3 className="mm-lab__title">{c.lab.labTitle[lang]}</h3></div>
            {/* <MiLab painting={labPainting("…", lang)} label={c.lab.label[lang]} hint={c.lab.hint[lang]} … /> */}
          </div>
        </div>
      </section>

      {/* Puerta a la siguiente sala: si está abierta, enlaza a ella; si no, al recorrido */}
      <section className="cap-next" aria-labelledby="cap-next">
        <div className="mm-wrap cap-next__grid">
          <div>
            <Split as="h2" id="cap-next" html={c.next.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.next.text[lang]}</p>
          </div>
          <Link className="cap-door mm-textured mm-reveal" data-theme={next.theme} data-fx="drift"
                href={next.status === "open" ? `${href(lang, "movements")}/${next.slug[lang]}` : href(lang, "journey")}>
            <Artwork slug={next.work!} lang={lang} sizes="(min-width: 1024px) 34vw, 90vw" ratio="4 / 3" caption="none" />
            <span className="cap-door__text">
              <span className="cap-door__label">{next.status === "open" ? c.next.stopOpen[lang] : c.next.stopLabel[lang]}</span>
              <span className="mm-epoch-title cap-door__name">{next.name[lang]}</span>
              <span className="cap-door__line">{next.line[lang]}</span>
            </span>
          </Link>
        </div>
      </section>

      {/* Ticket */}
      <section className="cap-ticket" aria-labelledby="cap-ticket">
        <div className="mm-wrap cap-ticket__grid">
          <div>
            <Split as="h2" id="cap-ticket" html={c.ticket.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.ticket.text[lang]}</p>
          </div>
          <div className="cap-ticket__wrap mm-reveal">
            <Ticket lang={lang} theme="<id>" number={`020${stop}`} work={c.hero.work} kicker={c.ticket.kicker[lang]}
                    title={self.name[lang]} line={c.ticket.line[lang]} stamp={ROMAN[stop - 1]} className="cap-ticket__ticket"
                    date={<VisitMark movement={self.id} lang={lang} savedLabel={c.ticket.saved[lang]} />} />
          </div>
        </div>
      </section>
    </>
  );
}
```

Cada `<section>` lleva `aria-labelledby` con el `id` de su título. Los ids de título son únicos en la página (`cap-…`).

## 6. Escribir el CSS de la sala

`src/styles/<id>.css`, con un prefijo propio de dos o tres letras para las clases. Empieza así:

```css
/* ═════════════════ Sala de <Movimiento> ═════════════════ */
html:has(.cap[data-theme="<id>"]) { background: <var(--bg) en hex>; }  /* + color-scheme: dark si es oscuro */
```

Y siempre, al final, los dos bloques de respaldo:

```css
/* Pantallas pequeñas y movimiento reducido: sin anclar */
@media (max-width: 1023px), (prefers-reduced-motion: reduce) { … }
/* Solo movimiento reducido: sin animaciones, todo en su estado final */
@media (prefers-reduced-motion: reduce) { … }
```

## 7. Registrar y abrir la sala

1. En `src/app/[lang]/movements/[slug]/page.tsx`:
   ```tsx
   import { <Nombre>Capsule } from "@/components/capsule/<Nombre>Capsule";
   import { <id> } from "@/content/capsules/<id>";
   import "@/styles/<id>.css";
   // en el mapa capsules:
   <id>: { Component: <Nombre>Capsule, line: <id>.hero.line, footer: { work: "slug-unico", focus: "50% 45%" } },
   ```
2. En `src/content/movements.ts`, en la entrada del movimiento: `status: "open"`, `theme: "<id>"`, `lab: { es, en }` y, si hace falta, cambia `work` por una obra más representativa.
3. Si forma parte de una ruta, añádela a `src/content/routes.ts`.
4. Revisa la sala **anterior** de la ruta: su puerta ya debería enlazar sola a la nueva (usa `next.status`); si es una sala vieja con el enlace fijo, cámbialo como en el paso 5.
5. Si quieres que sus artistas aparezcan en `/artistas`, añádelos a `src/content/artists.ts`.

Al abrirla, aparece sola en: el índice (banda iluminada y regla de salas), el recorrido (si está en una ruta) y la página de artistas (por sus artistas).

## 8. Comprobar

Pasa la lista de [`07-verificacion.md`](07-verificacion.md): lint, build, la sala en escritorio (1440×900) y en móvil (375 px), los dos idiomas, movimiento reducido, el laboratorio con teclado, las animaciones en su punto inicial y final, y que «atrás» y los enlaces funcionen.
