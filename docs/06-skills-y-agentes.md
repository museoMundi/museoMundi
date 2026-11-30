# 06 · Skills y agentes

## Qué es una skill

Una *skill* es una carpeta con un archivo `SKILL.md`: instrucciones empaquetadas para un tipo de tarea (diseñar una página, revisar animaciones, auditar accesibilidad…), a veces con referencias, datos y scripts al lado. El agente lee la descripción de cada skill disponible y, cuando la tarea encaja, carga el `SKILL.md` completo y lo sigue.

Formato mínimo:

```markdown
---
name: nombre-en-minusculas
description: Cuándo usar esta skill, en una o dos frases concretas. Es lo único que el agente ve antes de cargarla, así que tiene que decir claramente para qué tareas sirve y para cuáles no.
---

# Título

Instrucciones en pasos: qué leer primero, qué hacer, qué no hacer, cómo comprobar el resultado.
```

Al lado puede haber `reference/*.md` (documentación que la skill manda leer solo cuando hace falta), `scripts/` (herramientas ejecutables) y `assets/`.

## Dónde están las skills de este proyecto

Hay **dos sitios**:

| Dónde | Qué hay | ¿En el repositorio? |
| --- | --- | --- |
| `C:\art\.claude\skills\` (la carpeta de trabajo del fundador, **fuera** del repo) | 49 skills de diseño de terceros: el «router» de diseño, impeccable, animación, UI/UX, etc. | **No.** Son de terceros y pesadas; se instalan aparte. |
| `web/.claude/skills/nueva-sala/` | La skill propia del proyecto para crear una sala. | **Sí.** |

`C:\art\skills-lock.json` registra de dónde sale cada skill instalada (repositorio de GitHub, commit y hash):

| Origen (GitHub) | Skills |
| --- | --- |
| `JaimeJunr/claude-code-frontend-skills` | `frontend-stack` (router), `design-taste-frontend`, `emil-design-eng`, `animate`, `animation-vocabulary`, `review-animations`, `improve-animations`, `find-animation-opportunities`, `apple-design`, `mobile-native`, `pick-ui-library`, `prototype`, `hallmark`, `minimalist-ui`, `high-end-visual-design`, `industrial-brutalist-ui`, `stitch-design-taste`, `ux-copy`, `user-research`, `research-synthesis`, `design-critique`, `design-handoff`, `image-to-code`, `imagegen-frontend-web`, `imagegen-frontend-mobile`, `brandkit`, `hyperframes*`, `media-use`, `verify`, `ship`, `write-swift`, `animate-expo`, `ask-sonner`, `design-mobile-apps` |
| `pbakaus/impeccable` | `impeccable` |
| `nextlevelbuilder/ui-ux-pro-max-skill` | `ui-ux-pro-max`, `ui-styling`, `design-system`, `design`, `brand`, `banner-design`, `slides` |
| `anthropics/skills` | `frontend-design` |
| `devinilabs/pro-skill` | `cinematic-scroll-storytelling` |
| `menervatripolska/awwwards-r3f-scroll-webgl-skill` | `r3f-scroll-webgl` |
| `UnlimitedxIQ/consulting-pro-skills-pack` | `3d-immersive` |

Para instalarlas en otra máquina, con la CLI de skills (la misma que generó `skills-lock.json`):

```bash
cd C:\art                     # o la carpeta que contenga web/
npx skills add pbakaus/impeccable
npx skills add JaimeJunr/claude-code-frontend-skills
npx skills add nextlevelbuilder/ui-ux-pro-max-skill
npx skills add anthropics/skills       # elige frontend-design
```

Si esa CLI no está disponible, basta con clonar cada repositorio y copiar las carpetas de skills (las que contienen `SKILL.md`) a `.claude/skills/`.

## Cuáles usamos y para qué

No hace falta cargarlas todas: cada una trae su propio reglamento, y mezclar muchas da resultados genéricos. Lo que nos funcionó:

| Tarea | Skill | Cómo la usamos |
| --- | --- | --- |
| Cualquier trabajo de diseño de interfaz | **`frontend-stack`** | Es el *router*: dice qué skill lleva cada fase (diagnóstico, dirección, construcción, movimiento, revisión) y qué regla gana si dos chocan. Cargarlo primero. |
| Dirección visual de una página | `frontend-design` (base) + `design-taste-frontend` | Elegir composición, tipografía y evitar el aspecto de plantilla. Las reglas del proyecto (`01-proyecto.md`) mandan sobre las de la skill. |
| Crítica, auditoría, pulido | **`impeccable`** | `critique` para revisar una página, `audit` para accesibilidad y rendimiento, `polish` antes de cerrar. Tiene un **detector** muy útil (ver abajo). |
| Construir una animación | `animate` | Decide si algo debe animarse, con qué curva y duración, y cómo respetar movimiento reducido. |
| Revisar animaciones existentes | `review-animations`, `improve-animations` | Antes de dar por buena una sala muy animada. |
| Reglas de UX, accesibilidad y Next/Tailwind | `ui-ux-pro-max` | Búsquedas concretas (`--domain ux`, `--stack nextjs`). No para cambiar la paleta: el proyecto ya tiene sistema. |
| Textos de interfaz | `ux-copy` | Botones, avisos, mensajes vacíos. |
| Scroll cinematográfico | `cinematic-scroll-storytelling` | Ideas de patrones anclados. Ojo: propone GSAP; aquí no se usa (tenemos `Motion`). |

Las skills de 3D (`3d-immersive`, `r3f-scroll-webgl`) proponen React Three Fiber; en el proyecto solo se usa WebGL2 propio y únicamente cuando explica algo.

### El detector de impeccable

Analiza una página en un navegador sin interfaz y lista patrones problemáticos:

```bash
C:/art/.claude/skills/impeccable/scripts/impeccable detect --json http://localhost:3000/es/movimientos/gotico --viewport 1440x900
```

En Windows sin `sh`, usa `impeccable.cmd`. También puede hacer capturas de página completa:

```bash
C:/art/.claude/skills/impeccable/scripts/impeccable shot http://localhost:3000/es/recorrido --viewport 1440x900 --full --out <carpeta-temporal>
```

**Falsos positivos conocidos** (no hay que «arreglarlos»):

- `cream-palette`: el fondo crema es una decisión de identidad del museo.
- `bounce-easing`: el rebote del sello del ticket es intencionado.
- `italic-serif-display` / `overused-font`: las tipografías de época (Bodoni cursiva en Impresionismo, Fraunces en Post-Impresionismo) las fija el tema.

Las capturas de página completa no disparan los revelados por scroll: verás textos y obras ocultos. Es normal.

## Trabajar con otros agentes o modelos

### Claude Code

Lee `CLAUDE.md`/`AGENTS.md` y las skills de `.claude/skills/` automáticamente. Si abres la sesión en `C:\art`, tendrá también las 49 skills de diseño; si la abres en `web/`, solo la skill del proyecto (y la documentación).

### Codex, Cursor, Gemini, Copilot u otros

No cargan las skills de Claude por sí solos, pero las skills son Markdown: se pueden usar igual.

1. Pide al agente que lea `AGENTS.md` y esta carpeta `docs/` antes de nada (Codex y Cursor leen `AGENTS.md` automáticamente).
2. Para una tarea concreta, indícale la skill: «lee `.claude/skills/nueva-sala/SKILL.md` y síguelo». Para una de diseño de terceros: «lee `C:/art/.claude/skills/impeccable/SKILL.md` y la referencia que te indique».
3. Los scripts de las skills (`impeccable detect`, `ui-ux-pro-max/scripts/search.py`) se ejecutan desde cualquier terminal.
4. Si el agente no tiene navegador, al menos debe pasar `pnpm lint` y `pnpm build`, y pedirte que revises la sala en el navegador.

### Contexto que todo agente debe conocer

- **Next.js 16** difiere de lo que suelen saber los modelos (`proxy.ts`, `cacheComponents`, `PageProps`). Leer `node_modules/next/dist/docs/` si hay dudas.
- El repositorio es `web/`; no subas nada de fuera (skills, referencias, sistema de diseño original).
- **No cambies la identidad visual** sin que lo pida el fundador: está en `01-proyecto.md`.
- Las obras solo se añaden por `works.source.json` + `pnpm works`.
- Las APIs de museos limitan peticiones: espera entre consultas; no lances búsquedas en paralelo.
- El panel del navegador de algunos entornos, si está oculto, congela animaciones y `requestAnimationFrame`: una captura puede mostrar una animación a medias. Comprueba el estado con JavaScript (`getComputedStyle`, `dataset.step`) antes de concluir que algo falla.

## Escribir una skill nueva

Cuándo vale la pena: cuando una tarea se repite y tiene pasos que se olvidan (crear una sala, añadir un idioma, preparar una ruta nueva).

1. Crea `web/.claude/skills/<nombre>/SKILL.md` (dentro del repo, para que la tengan todos).
2. Frontmatter con `name` y una `description` concreta: «Usar cuando… No usar para…».
3. Cuerpo en pasos numerados y verificables. Enlaza a la documentación en lugar de copiarla (`docs/04-crear-una-sala.md`), así no se desincroniza.
4. Incluye una sección de **comprobación final** (comandos y qué mirar).
5. Si necesita datos o plantillas grandes, ponlos en `reference/` o `assets/` dentro de la carpeta y di en el `SKILL.md` cuándo leerlos.
6. Pruébala: pide a un agente nuevo, sin contexto, que haga la tarea solo con la skill. Lo que haga mal es lo que falta explicar.

Ejemplo real: [`../.claude/skills/nueva-sala/SKILL.md`](../.claude/skills/nueva-sala/SKILL.md).
