# 07 · Verificación

Nada se da por terminado sin pasar esta lista. Si algo no se pudo comprobar (por ejemplo, el agente no tiene navegador), hay que decirlo al entregar.

## 1. Código

```bash
pnpm lint     # sin errores ni avisos
pnpm build    # sin errores; genera estáticas todas las salas en los dos idiomas
```

- Si `tsc` se queja de `PageProps<"/[lang]/nueva-ruta">` en una página nueva, es porque Next aún no regeneró los tipos de rutas: desaparece al arrancar `pnpm dev` o compilar.
- No dejes `console.log`, código comentado ni archivos temporales en el repositorio.

## 2. En el navegador

Arranca `pnpm dev` y revisa cada página tocada:

**Tamaños**
- Escritorio **1440×900**: todo lo anclado cabe en la pantalla (título, texto, imagen, controles).
- Móvil **375 px**: sin scroll horizontal. Comprobación rápida en la consola: `document.documentElement.scrollWidth === innerWidth`.

**Idiomas**
- `/es/…` y `/en/…`; el botón ES/EN lleva a la página equivalente.

**Animaciones**
- Cada sección con `data-progress` en su punto inicial, intermedio y final.
- Las secciones ancladas: cambian los pasos (`data-step`) y se desanclan en móvil.
- La entrada se anima una vez y queda bien al terminar.

**Laboratorio**
- Ratón: arrastrar, pulsar, controles.
- Teclado: Tab llega a todo, las flechas mueven, Enter/Espacio activan, el foco se ve.
- Táctil (o emulación móvil): se puede usar sin que la página se quede bloqueada fuera del escenario.
- Sin WebGL2 (si lo usa): queda la obra visible.

**Navegación**
- Entrar a la sala desde el índice → empieza arriba, aunque se haga clic mientras el scroll aún se desliza.
- «Atrás» → vuelve a la altura del índice. «Adelante» → vuelve a la altura de la sala.
- La puerta del final lleva a la sala siguiente (o al recorrido si no está abierta).
- La sala aparece en el índice, la regla de salas, el recorrido (si está en una ruta) y artistas.

**Movimiento reducido**
- En DevTools → Rendering → *Emulate CSS prefers-reduced-motion: reduce*: todo visible y en su estado final, sin animaciones automáticas, laboratorio usable.

## 3. Diseño

```bash
C:/art/.claude/skills/impeccable/scripts/impeccable detect --json http://localhost:3000/es/movimientos/<slug> --viewport 1440x900
```

Solo deberían salir los falsos positivos conocidos (`cream-palette`, `bounce-easing`, tipografías de época). Ver [`06-skills-y-agentes.md`](06-skills-y-agentes.md).

Además, a ojo:

- Nada del «aspecto IA» (lista en [`01-proyecto.md`](01-proyecto.md)).
- Contraste legible en tarjetas sobre obras (si no se lee, la tarjeta lleva fondo sólido del color de la sala).
- La pintura del pie de página no la usa otra página.

## 4. Contenido

- Todos los textos en los dos idiomas y sin errores.
- Cada dato con fuente; nada que describa una obra de forma falsa.
- Cada obra con su crédito; las réplicas, marcadas.

## Trucos para revisar con un navegador automatizado

- Los revelados dependen del scroll: para ver una sección «revelada» sin bajar, añade `is-in` por consola: `document.querySelectorAll('.mm-reveal,.mm-mask,[data-split]').forEach(e => e.classList.add('is-in'))`.
- Para inspeccionar sin esperar transiciones: inyecta `*{transition-duration:0s!important}`.
- Si el panel del navegador está oculto, `requestAnimationFrame` y las animaciones pueden congelarse y las capturas salir a medias: comprueba con JavaScript (`getComputedStyle(el).opacity`, `el.dataset.step`, píxeles de un canvas) antes de concluir que algo está roto.
- Con Lenis activo, `window.scrollTo` funciona; para simular la rueda, usa eventos de scroll reales.
- Para comprobar varias páginas en móvil de una vez, se pueden cargar en `<iframe>` de 375 px desde la consola y medir `scrollWidth`.
