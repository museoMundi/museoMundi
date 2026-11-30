# Museo Mundi · instrucciones para agentes

Museo digital de historia del arte, gratuito y de código abierto, en español e inglés (Next.js 16, React 19, TypeScript, Tailwind 4, Lenis, WebGL2 propio, pnpm).

**Antes de tocar nada, lee `docs/README.md`**: explica el proyecto, la arquitectura, de dónde salen las imágenes, cómo se crea una sala, cómo funcionan las animaciones y los laboratorios, las skills de diseño, cómo verificar y qué falta.

Reglas que no se negocian:

- Solo imágenes **reales de dominio público o CC0**, añadidas con `content/works.source.json` + `pnpm works` (ver `docs/03-obras-e-imagenes.md`). Nunca imágenes generadas.
- Todo texto visible en **español e inglés**. Datos comprobados.
- Respeta la identidad visual y evita el «aspecto IA» (lista en `docs/01-proyecto.md`).
- Cada animación explica algo; todas respetan `prefers-reduced-motion` y tienen versión móvil.
- Antes de entregar: `pnpm lint`, `pnpm build` y la lista de `docs/07-verificacion.md`.
- Para una sala nueva, sigue `.claude/skills/nueva-sala/SKILL.md`.
- Commit o push solo si la persona lo pide.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
