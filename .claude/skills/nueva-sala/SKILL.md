---
name: nueva-sala
description: Crear o terminar una sala (cápsula) de Museo Mundi para un movimiento artístico, de la investigación y las obras de dominio público hasta el tema de época, las animaciones con scroll, el laboratorio interactivo, el registro y la verificación. Usar cuando se pida "abrir", "hacer" o "seguir con" una sala o movimiento (Bizantino, Ukiyo-e, Romanticismo…). No usar para cambios en salas ya terminadas que no toquen su estructura, ni para las páginas generales (portada, índice, recorrido, artistas).
---

# Nueva sala de Museo Mundi

Antes de empezar, lee (en este orden): `docs/01-proyecto.md`, `docs/02-arquitectura.md` y `docs/04-crear-una-sala.md`. Esta skill es la lista de control; los detalles están en esos documentos.

## 1. Decidir

- Elige el movimiento en `src/content/movements.ts` (`status: "soon"`).
- Escribe en una frase qué debe entender el visitante y qué va a **tocar** en el laboratorio. El laboratorio tiene que hacer visible esa idea, no adornar.
- Busca obras: `pnpm works:find met|aic|commons "…"` (ver `docs/03-obras-e-imagenes.md`). Mira cada imagen antes de elegir. Si no hay obras de dominio público suficientes, para y propón otro movimiento.

## 2. Obras

- Añade las elegidas a `content/works.source.json` con `title`, `artist` y `date` en ES y EN; `large: true` para la entrada y los zooms; `museum` y «(réplica)» si procede.
- `pnpm works`. Si algo falla a mitad, vuelve a ejecutarlo.

## 3. Textos

- `src/content/capsules/<id>.ts` con el esqueleto de `docs/04-crear-una-sala.md`: `hero`, de dónde viene, 1–2 secciones centrales, `lab`, `next` (con `stopLabel` y `stopOpen`) y `ticket`.
- Cada dato comprobado. Títulos con una palabra en `<em>`. Párrafos cortos. Todo en los dos idiomas.

## 4. Tema

- `tokens.css` (colores), `components.css` (fuente de época, textura, cursor), tipo `Epoch` en `movements.ts`. Contraste ≥ 4.5:1 para el texto.

## 5. Componente y estilos

- `src/components/capsule/<Nombre>Capsule.tsx` partiendo de la sala más parecida (tabla en `docs/04-crear-una-sala.md`).
- Al menos **dos momentos animados distintos** además del laboratorio, elegidos de `docs/05-movimiento-e-interactividad.md` (zoom anclado, pasos anclados, galería horizontal, «se completa al leer», luz que recorre…), y una entrada con animación propia.
- `src/styles/<id>.css` con prefijo propio, `html:has(.cap[data-theme="<id>"])` y los bloques de móvil y movimiento reducido al final.
- Laboratorio en `src/components/client/<Nombre>Lab.tsx` siguiendo «Cómo hacer un laboratorio nuevo» (demostración al aparecer, teclado, táctil, movimiento reducido, respaldo sin WebGL, que quepa en pantalla).

## 6. Registrar y abrir

- `src/app/[lang]/movements/[slug]/page.tsx`: import del componente, de la cápsula y del CSS; entrada en `capsules` con una pintura de pie **que no use otra página**.
- `movements.ts`: `status: "open"`, `theme`, `lab`.
- `routes.ts` si va en una ruta; revisa la puerta de la sala anterior.
- `artists.ts` para sus artistas, si tiene sentido.

## 7. Comprobar (obligatorio)

Sigue `docs/07-verificacion.md`. Como mínimo:

- `pnpm lint` sin avisos y `pnpm build` sin errores.
- La sala en `/es/movimientos/<slug>` y `/en/movements/<slug>`, a 1440×900 y a 375 px (sin scroll horizontal).
- Cada animación en su punto inicial, intermedio y final; cada sección anclada cabe en 900 px de alto.
- El laboratorio con ratón y con teclado.
- Con movimiento reducido todo se ve en su estado final.
- Al entrar desde el índice, la sala empieza arriba; «atrás» vuelve a la altura del índice.

Termina contando qué obras añadiste, qué hace cada sección y el laboratorio, y lo que no pudiste comprobar.
