# Documentación de Museo Mundi

Esta carpeta explica **todo lo necesario para seguir construyendo el museo**: qué es, cómo está hecho, de dónde salen las imágenes, cómo se crea una sala nueva, cómo se hacen las animaciones y los laboratorios, cómo usar las *skills* de diseño y qué falta por hacer.

Está escrita para dos tipos de lectores:

- **Personas** que quieren colaborar.
- **Agentes de IA** (Claude Code, Codex, Cursor, Gemini u otros modelos) que entran al repositorio sin el contexto de las conversaciones anteriores.

> Si eres un agente: lee primero este archivo, después [`01-proyecto.md`](01-proyecto.md) y [`02-arquitectura.md`](02-arquitectura.md). Si tu tarea es una sala nueva, sigue [`04-crear-una-sala.md`](04-crear-una-sala.md) paso a paso. Antes de dar algo por terminado, pasa la lista de [`07-verificacion.md`](07-verificacion.md).

Los documentos están en español porque es el idioma de trabajo del proyecto (el código también comenta en español). La web es bilingüe: todo texto visible existe en español y en inglés.

## Índice

| Documento | Qué contiene |
| --- | --- |
| [`01-proyecto.md`](01-proyecto.md) | Qué es Museo Mundi, a quién va dirigido, principios editoriales y de diseño, estado actual (salas abiertas, rutas). |
| [`02-arquitectura.md`](02-arquitectura.md) | Stack, estructura de carpetas, rutas e idiomas, modelo de datos, estilos y temas por época, componentes, particularidades de Next.js 16. |
| [`03-obras-e-imagenes.md`](03-obras-e-imagenes.md) | Política de licencias, fuentes (The Met, Art Institute of Chicago, Wikimedia Commons), cómo buscar obras, el formato de `works.source.json`, el script de descarga, recortes y créditos. |
| [`04-crear-una-sala.md`](04-crear-una-sala.md) | Receta completa para una sala nueva: investigación, obras, textos, tema, componente, registro, apertura y comprobaciones. |
| [`05-movimiento-e-interactividad.md`](05-movimiento-e-interactividad.md) | El motor de scroll (`Motion`), los efectos por velocidad (`ScrollFX`), el scroll suave (`SmoothScroll`), recetas CSS con `--p`, catálogo de laboratorios y cómo hacer uno nuevo (WebGL2, canvas, SVG, CSS). |
| [`06-skills-y-agentes.md`](06-skills-y-agentes.md) | Qué son las *skills*, cuáles hay instaladas, cuándo usar cada una, cómo usarlas con otros agentes o modelos y cómo escribir una nueva. |
| [`07-verificacion.md`](07-verificacion.md) | Lista de comprobaciones antes de entregar: lint, build, navegador, móvil, movimiento reducido, detector de diseño, accesibilidad. |
| [`08-pendiente.md`](08-pendiente.md) | Lo que falta: salas por abrir, páginas sin hacer, enlaces provisionales, problemas conocidos e ideas. |

## Inicio rápido

```bash
cd web            # el repositorio es esta carpeta
pnpm install
pnpm dev          # http://localhost:3000 → redirige a /es o /en según el navegador
pnpm lint
pnpm build
```

Comandos del proyecto:

| Comando | Para qué |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo (Turbopack). |
| `pnpm build` | Compilación de producción. Debe pasar siempre antes de un commit. |
| `pnpm lint` | ESLint. Debe quedar sin errores ni avisos. |
| `pnpm works` | Descarga y verifica las obras listadas en `content/works.source.json`. |
| `pnpm works --force` | Vuelve a descargar todas las obras. |
| `pnpm works:find <met\|aic\|commons> "búsqueda"` | Busca obras candidatas de dominio público (no descarga nada). |

## Mapa mental en una línea por pieza

- **Movimiento** (`src/content/movements.ts`): una entrada del índice cronológico. Puede estar `open` (tiene sala) o `soon` (en preparación).
- **Sala** o **cápsula**: la página de un movimiento abierto. Sus textos viven en `src/content/capsules/<id>.ts` y su composición en `src/components/capsule/<Nombre>Capsule.tsx`.
- **Laboratorio**: el componente interactivo de cada sala (`src/components/client/*Lab.tsx`).
- **Tema de época**: paleta, tipografía, textura y cursor propios de cada sala (`data-theme="<id>"`).
- **Ruta**: un orden recomendado de salas (`src/content/routes.ts`). Hay dos completas.
- **Obra**: una imagen real de dominio público o CC0, descargada por script y descrita en `src/content/works.json`.
- **Ticket**: la entrada sellada al final de cada sala; el progreso se guarda en `localStorage` (`mm:progress`).
