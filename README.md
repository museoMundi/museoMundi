# Museo Mundi

**museomundi.com** · Un museo digital, gratuito y de código abierto, para recorrer la historia del arte. En español y en inglés.

*A free, open-source digital museum for walking through art history. In Spanish and English.*

Cada movimiento es una sala: obras reales de dominio público, textos breves, animaciones con el scroll que desarrollan lo que cuenta el texto y un laboratorio interactivo. La primera ruta tiene cinco salas abiertas:

| Sala | Laboratorio |
| --- | --- |
| Renacimiento | Líneas de fuga: construye una habitación en perspectiva |
| Barroco | La vela: ilumina un bodegón con WebGL2 |
| Impresionismo | La lupa: las pinceladas de los *Nenúfares* de Monet |
| Post-Impresionismo | Los puntos: tu ojo mezcla los colores de Seurat |
| Abstracción y Bauhaus | La retícula: compón como Mondrian |

## Stack

- [Next.js 16](https://nextjs.org) (App Router, `cacheComponents`), React 19, TypeScript
- Tailwind CSS 4 + tokens propios por época (paleta, tipografía, textura)
- [Lenis](https://lenis.darkroom.engineering/) para el scroll suave
- WebGL2 sin librerías para los laboratorios de luz y de puntos
- pnpm

## Desarrollo

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint
pnpm build
```

Las rutas en español se reescriben a las carpetas en inglés en `src/proxy.ts` (`/es/movimientos` → `/es/movements`).

## Obras

Todas las imágenes son de dominio público o CC0. La lista está en `content/works.source.json`; el script

```bash
pnpm works            # descarga solo lo que falta
pnpm works --force    # vuelve a descargar todo
```

comprueba la licencia en la API de cada fuente (The Met, Art Institute of Chicago, Wikimedia Commons), genera versiones `webp` en `public/works/` y escribe los metadatos en `src/content/works.json`.

## Estructura

```
src/app/[lang]/            páginas (portada, movimientos, salas)
src/content/               movimientos, cápsulas de cada sala, obras
src/components/capsule/    una sala por movimiento
src/components/client/     motor de movimiento, laboratorios, WebGL
src/styles/                tokens, componentes y estilos de cada sala
scripts/fetch-works.mjs    descarga y verificación de obras
```

Para añadir una sala: escribe su cápsula en `src/content/capsules/`, su componente en `src/components/capsule/` y regístrala en `src/app/[lang]/movements/[slug]/page.tsx`.
