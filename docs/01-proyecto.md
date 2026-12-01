# 01 · El proyecto

## Qué es

**Museo Mundi** ([museomundi.com](https://museomundi.com)) es un museo digital de historia del arte, **gratuito, sin cuentas, sin anuncios y de código abierto**, en español y en inglés.

Cada movimiento artístico es una **sala** que se recorre haciendo scroll:

1. Una **entrada** con una obra emblemática y una animación que ya cuenta algo.
2. Unas pocas **secciones** con textos breves y obras reales, donde la animación desarrolla lo que dice el texto (no decora).
3. Un **laboratorio**: una pieza interactiva para entender una idea haciéndola (la perspectiva, la luz de una vela, la mezcla óptica, el canon egipcio…).
4. La **puerta** a la siguiente sala de la ruta.
5. Un **ticket** de museo sellado que queda guardado en el navegador.

La misión, tal como la formuló el fundador: el arte es lo que nos define como sociedad, desde la Edad de Piedra.

## Para quién

- Cualquier persona curiosa, sin formación previa en arte.
- Estudiantes y docentes, que pueden usar las salas en clase.
- Lectura en móvil y en escritorio. Una sala se lee en 4–5 minutos.

## Estado actual (1 de diciembre de 2026)

**29 salas abiertas**: los 26 movimientos del catálogo original, **Mesopotamia**, **Olmeca y maya** y **Arte islámico**, las primeras salas fuera de Europa (todavía sin ruta; irán en nuevas rutas). Las dos primeras rutas completas:

| Ruta | Salas, en orden | Laboratorios |
| --- | --- | --- |
| **De la cueva a la catedral** (`route2`) | Arte rupestre → Antiguo Egipto → Grecia clásica → Roma → Gótico | La antorcha · El canon · Contrapposto · El mosaico · La vidriera |
| **Cinco siglos para aprender a mirar** (`route1`) | Renacimiento → Barroco → Impresionismo → Post-Impresionismo → Abstracción y Bauhaus | Líneas de fuga · La vela · La lupa · Los puntos · La retícula |

La ruta 2 es anterior en el tiempo: el Gótico termina con una puerta al Renacimiento, donde empieza la ruta 1.

Páginas hechas: portada (`/es`), índice de movimientos (`/es/movimientos`), cada sala (`/es/movimientos/<slug>`), recorrido (`/es/recorrido`), artistas (`/es/artistas`) y nosotros (`/es/nosotros`, `/en/about`). Lo que falta está en [`08-pendiente.md`](08-pendiente.md).

## Principios editoriales

1. **Obras reales, nunca imágenes inventadas.** Toda imagen es una fotografía de dominio público o CC0 de la obra auténtica (o de una réplica, y entonces se dice: «réplica del Museo Anthropos, Brno»). Prohibido usar imágenes generadas por IA haciéndose pasar por obras.
2. **Datos con fuente.** Fechas, atribuciones y anécdotas deben poder comprobarse en la ficha del museo o en una fuente fiable. Ante la duda, se suaviza («hacia», «unos», «algunos investigadores piensan») o se quita.
3. **Textos breves y claros.** Frases cortas, sin jerga; si aparece un término técnico (contrapposto, encáustica, trampantojo), se explica en la misma frase.
4. **Cada animación explica algo.** Si una animación no ayuda a entender lo que dice el texto, sobra.
5. **Bilingüe desde el principio.** Ningún texto se publica solo en un idioma.
6. **Accesible y respetuoso.** Contraste legible, teclado, lectores de pantalla y `prefers-reduced-motion` en todo. Sin rastreo de ningún tipo.

### Cómo se escribe una sala

- Título de sección corto, con **una sola palabra en cursiva** (`<em>`) que sostiene la idea: «Antes, el fondo era de <em>oro</em>».
- Párrafos de 2–4 frases. Dos o tres párrafos por sección como máximo.
- La primera sección suele contar **de dónde viene** el movimiento (qué había antes); la penúltima, **qué viene después**.
- Fechas en formato del idioma: «c. 1400 – 1600», «hace unos 17 000 años» / «about 17,000 years ago», «a. C.» / «BC».
- Comillas: «» en español, “” en inglés.
- No se usan etiquetas pequeñas encima de los títulos ni numeraciones del tipo «01 —».

## Principios de diseño

El estilo es **editorial, de museo clásico**: tipografía serif grande, mucho aire, pinturas reales a buen tamaño, marcos y cartelas.

Cada sala tiene una **piel de época** (paleta, tipografía, textura y cursor propios): el Barroco es oscuro y cálido; el Gótico, azul noche para que el vidrio brille; Egipto, de papiro; la Bauhaus, de primarios.

El fundador **rechaza el aspecto «hecho por IA»**. Evitar siempre:

- Un punto o símbolo delante del nombre «Museo Mundi».
- Etiquetas en mayúsculas y monoespaciadas sobre los títulos, sobre todo numeradas («01 — Introducción»).
- Emblemas geométricos genéricos y recuadros con borde discontinuo como relleno.
- Tarjetas idénticas en rejilla para todo, gradientes decorativos y sombras grises genéricas.
- Flechas «→» pegadas a todos los enlaces y metadatos unidos con «·» en cada línea.

Y buscar siempre:

- Obras reales grandes, con su crédito en una línea discreta.
- Animaciones ligadas al scroll que cuenten algo (la estatua que se recompone, la antorcha que recorre Lascaux, las líneas de fuga que se trazan).
- Variedad de composición entre secciones: texto + obra, zoom anclado, galería horizontal, pasos anclados, laboratorio.
- Movimiento «con Lenis» (scroll suave) en todas las páginas.

## Decisiones tomadas (no reabrir sin motivo)

- Nombre **Museo Mundi**, dominio **museomundi.com**.
- Rutas en el idioma del visitante: `/es/movimientos`, `/en/movements` (ver [`02-arquitectura.md`](02-arquitectura.md)).
- No hay «Día 1 de 5»: las salas se recorren como **rutas** y también se pueden visitar sueltas desde el índice.
- Las imágenes se descargan y se optimizan con un script propio; no se usa el optimizador de imágenes de Vercel ni de Next.
- Licencias: código MIT, textos CC BY 4.0, imágenes según su fuente (dominio público o CC0).
- Sin backend por ahora: el progreso vive en `localStorage`. Cuentas y Supabase quedaron aplazados.
