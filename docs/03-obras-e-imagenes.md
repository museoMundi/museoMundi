# 03 · Obras e imágenes

## La regla

**Solo imágenes de dominio público o CC0, siempre de la obra real.** Sin excepciones, ni siquiera como relleno provisional. El script de descarga comprueba la licencia en la API de cada fuente y se niega a descargar lo que no cumpla.

Esto descarta, por ahora, a casi todos los artistas que murieron hace menos de unos 70–95 años (Picasso, Braque, Matisse, Dalí, Magritte, Frida Kahlo…), y también obras anteriores a 1929 que los museos de Estados Unidos aún no marcan como dominio público. Por eso el Cubismo, el Surrealismo o el Dadá están pendientes: hay que encontrar obras de autores fallecidos hace tiempo o esperar.

Si una imagen es de una **réplica** (Lascaux, Altamira y Chauvet, que no se pueden fotografiar libremente), el título y el crédito lo dicen: «Lascaux: caballos y uros (réplica)», «Réplica del Museo Anthropos, Brno (foto: Wikimedia Commons)».

## Fuentes

| Fuente | `source` | Qué buena para | Licencia | Notas técnicas |
| --- | --- | --- | --- | --- |
| **The Met** (Nueva York) | `met` | Egipto, Grecia y Roma, Edad Media, pintura europea, copias de pinturas murales egipcias | Open Access, CC0, campo `isPublicDomain` | La búsqueda antigua (`/v1/search`) **se retiró el 1 de octubre de 2026**: usar `/public/collection/v1.1/search` (paginada con `offset` y `limit`). Las fichas siguen en `/v1/objects/{id}`. Bloquea (página HTML de Incapsula) si se pregunta muy seguido: espaciar las peticiones. |
| **Art Institute of Chicago** | `aic` | Impresionismo, Post-Impresionismo, primeras vanguardias, estampas japonesas | CC0, campo `is_public_domain` | Imágenes por IIIF: `https://www.artic.edu/iiif/2/{image_id}/full/{ancho},/0/default.jpg`. Hay que usar `fetch` de Node con cabecera `AIC-User-Agent`; `curl` suele recibir 403. Algunas imágenes tienen como máximo 843 px de ancho. |
| **Wikimedia Commons** | `commons` | Fotografías de lugares y de obras in situ (catedrales, cuevas, edificios), réplicas | Se aceptan solo `Public domain` o `CC0` (campo `LicenseShortName`) | Limita las descargas seguidas (error 429): el script reintenta con espera. Muchas fotos son CC BY-SA: **no sirven**. |

El identificador `id` es el número del objeto (Met y AIC) o el nombre del archivo sin `File:` (Commons).

## Buscar obras: `pnpm works:find`

```bash
pnpm works:find met "Nakht facsimile" --dept 10   # departamento 10: arte egipcio
pnpm works:find met "Diadoumenos" --dept 13       # 13: arte griego y romano
pnpm works:find met "Giotto" --dept 11            # 11: pintura europea
pnpm works:find met "stained glass" --dept 7      # 7: The Cloisters
pnpm works:find aic "Kandinsky"
pnpm works:find commons "Lascaux replica"
```

Cada resultado muestra el `id`, título, autor, fecha y una miniatura (URL) para mirarla antes de elegir. El script solo lee: no toca el proyecto.

**Siempre mira la imagen antes de elegirla.** Muchos resultados son fragmentos, objetos menores o fotos con fondo raro. Una forma rápida de comparar varias candidatas es descargar las miniaturas y montarlas en una hoja de contactos con `sharp` (lo hicimos en todas las salas): así se ve de un golpe cuál funciona como entrada, cuál para un laboratorio y cuál para un detalle.

Criterios para elegir:

- **Entrada**: icónica, legible en pequeño, con buena resolución (idealmente ≥ 2000 px de ancho: marca `large`).
- **Zoom con scroll**: una zona concreta que valga la pena ampliar (una mano blanca nítida, una ventana pintada, la bahía azul de Bruegel). Anota su `focus`.
- **Laboratorio**: que la idea se vea en la obra (una figura entera para el canon, un rosetón para la luz, un rostro para el mosaico).
- Preferir **obras completas** y fotos de museo con fondo neutro.

## Añadir una obra: `content/works.source.json`

Cada entrada:

```jsonc
{
  "slug": "menna-caza",                  // id interno, en minúsculas con guiones; único
  "source": "met",                       // met | aic | commons
  "id": 548437,                          // id del objeto o nombre de archivo de Commons
  "title":  { "es": "…", "en": "…" },    // obligatorio, en los dos idiomas
  "artist": { "es": "…", "en": "…" },    // opcional: si falta, se usa el de la API
  "date":   { "es": "c. 1396–1347 a. C.", "en": "c. 1396–1347 BC" },  // opcional, igual
  "museum": "Catedral de Chartres (foto: Wikimedia Commons)",       // opcional: sustituye al de la API
  "focus": "30% 45%",                    // opcional: object-position por defecto
  "large": true,                         // opcional: genera también 2800 px (entradas, zooms)
  "iiifWidth": 3000,                     // opcional, solo AIC: pide más resolución (la lupa)
  "trim": [0.02, 0.06, 0.028, 0.055]     // opcional: recorta [izq, arriba, der, abajo] en fracciones
}
```

Consejos:

- Escribe siempre `title` en los dos idiomas, y `artist` y `date` cuando la API los dé en inglés o con formato raro («ca. 1396–1347 BCE» → «c. 1396–1347 a. C.» / «c. 1396–1347 BC»).
- En copias y facsímiles, dilo en el título o en la fecha: «(copia de la tumba de Menna)», «copia de 1924; original c. 1396–1347 a. C.».
- En fotos de Commons, pon en `museum` dónde está la obra y de dónde sale la foto.
- `trim` sirve para quitar marcos negros o bordes de la foto (lo usamos en *La ciudad ideal*).

## Descargar: `pnpm works`

```bash
pnpm works          # solo descarga lo que falta
pnpm works --force  # vuelve a descargar todo
```

Qué hace `scripts/fetch-works.mjs`, obra por obra:

1. Pide la ficha a la API de su fuente y **comprueba la licencia**; si no es dominio público o CC0, se detiene con un error.
2. Descarga la imagen original (en AIC, a 1686 px o `iiifWidth`).
3. Aplica `trim` si lo hay.
4. Calcula el color dominante y la proporción.
5. Genera `public/works/<slug>-640.webp`, `-1280`, `-2000` y, con `large`, `-2800` (sin pasar del tamaño original).
6. Escribe `src/content/works.json` con los textos del archivo fuente (que mandan sobre la API) y los datos técnicos.

Si una descarga falla a mitad, el JSON no se escribe: vuelve a ejecutar `pnpm works` y retoma lo que falta. Las respuestas 429 se reintentan solas con espera creciente.

`src/content/works.json` y `public/works/` se suben al repositorio (unos 40 MB): así nadie necesita las APIs para compilar.

## Usar una obra en el código

```tsx
import { getWork, labPainting } from "@/lib/works";
import { Artwork } from "@/components/Artwork";

<Artwork slug="giotto-adoracion" lang={lang} sizes="(min-width: 1024px) 24vw, 46vw" caption="credit" />

const w = getWork("giotto-adoracion");          // datos: título, autor, tamaños, ratio…
const p = labPainting("fayum-mujer", lang);     // para laboratorios: { src, srcSet, ratio, color, alt, credit }
```

Si una pieza necesita la imagen como capa sin marco (fundidos, fragmentos, fondos), se usa un `<img>` con `srcSet` hecho a partir de `w.sizes` (ver `Layer` en `ImpressionismCapsule.tsx` o `BauhausCapsule.tsx`).

## Créditos

- Con `caption="credit"`, `Artwork` escribe «Artista, *Título*, fecha · Museo», con enlace a la ficha original.
- En tarjetas o laboratorios, el crédito va en una línea `mm-credit` debajo.
- El pie de página indica las fuentes generales.
- El campo `photographer` (Commons) queda en los datos por si hiciera falta atribuir.

## Medir sobre una obra

Algunas piezas dibujan encima de la pintura (las líneas de fuga de *La ciudad ideal*, la cuadrícula del canon sobre Menna, la mano del zoom). Para medir coordenadas fiables:

1. Superpón con `sharp` una rejilla de porcentajes sobre la imagen y mírala (ver ejemplo abajo).
2. Anota las coordenadas en **porcentaje del ancho y del alto** de la obra completa.
3. Dibuja con un `<svg viewBox>` del mismo tamaño que la obra y `preserveAspectRatio="none"`, para que coincida aunque cambie el tamaño en pantalla.
4. Comprueba superponiendo las líneas finales sobre la imagen grande. Si una línea no sigue nada real en la pintura, quítala: es mejor dibujar menos que inventar.

```js
// Rejilla de medición: cada 5 % en rojo (alto) y azul (ancho).
const sharp = require("sharp");
const H = 1101, W = 2000; // tamaño de la imagen
const lines = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${
  lines(21, (i) => `<line x1="0" x2="${W}" y1="${(i * H) / 20}" y2="${(i * H) / 20}" stroke="red"/><text x="4" y="${(i * H) / 20 - 4}" fill="red" font-size="28">${i * 5}</text>`)
}${lines(21, (i) => `<line y1="0" y2="${H}" x1="${(i * W) / 20}" x2="${(i * W) / 20}" stroke="blue"/>`)}</svg>`;
const buf = await sharp("public/works/menna-caza-2000.webp").composite([{ input: Buffer.from(svg) }]).png().toBuffer();
await sharp(buf).toFile("medicion.png"); // guárdala fuera del repositorio
```
