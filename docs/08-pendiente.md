# 08 · Lo que falta

Estado al 30 de noviembre de 2026. Ordenado de más a menos importante dentro de cada bloque.

## Salas por abrir (16)

| Movimiento | Época | Obras disponibles hoy | Idea de laboratorio | Dificultad |
| --- | --- | --- | --- | --- |
| **Ukiyo-e** | s. XVII–XIX | Hokusai, Hiroshige y Utamaro en Met y AIC (dominio público) | Imprimir una estampa capa por capa (un taco por color) | Baja: muchas obras |
| **Romanticismo** | 1790–1850 | Turner, Friedrich, Delacroix, Goya (Met, AIC) | Lo sublime: tormenta y escala humana | Baja |
| **Realismo** | 1840–1880 | Courbet, Millet, Daumier | Pintar a la gente común a tamaño de cuadro de historia | Baja |
| **Neoclasicismo** | 1760–1830 | David, Canova, Ingres | Línea frente a color | Baja |
| **Rococó** | 1720–1780 | Fragonard, Boucher, Watteau | Los pasteles y la luz de los salones | Baja |
| **Manierismo** | 1520–1600 | Bronzino, Parmigianino, El Greco | Alargar las proporciones del canon | Media |
| **Bizantino** | 330–1453 | Iconos y mosaicos (Met), fotos de Rávena en Commons (comprobar licencias) | El oro y la mirada frontal del icono | Media |
| **Románico** | c. 1000–1150 | Pedret (Met), fotos de iglesias en Commons | Leer un tímpano como un cómic | Media |
| **Simbolismo** | 1880–1910 | Moreau, Redon, Böcklin | — | Media |
| **Art Nouveau** | 1890–1910 | Mucha (carteles), Tiffany (Met) | La línea «látigo» | Media |
| **Expresionismo** | 1905–1925 | Marc, Kirchner, Schiele (fallecidos antes de 1940; comprobar fichas) | El color como emoción | Media |
| **Fauvismo** | 1905–1908 | Derain, Vlaminck (comprobar); **Matisse no** (derechos) | El color arbitrario | Alta |
| **Futurismo** | 1909–1916 | Boccioni (†1916) | Pintar el movimiento | Alta |
| **Cubismo** | 1907–1920 | Juan Gris (†1927) quizás; **Picasso y Braque no** | Varios puntos de vista a la vez | Alta |
| **Dadá** | 1916–1924 | Muy pocas obras libres | — | Muy alta |
| **Surrealismo** | 1924–1945 | Casi nada libre (Dalí, Magritte, Ernst con derechos) | — | Muy alta |

Propuesta de **tercera ruta** («Del salón a la calle», s. XVIII–XIX): Rococó → Neoclasicismo → Romanticismo → Realismo → Ukiyo-e (que conecta con el Impresionismo por el japonismo).

La receta para abrir una sala está en [`04-crear-una-sala.md`](04-crear-una-sala.md) y en la skill `nueva-sala`.

## Páginas y funciones sin hacer

- **`/nosotros` (`/en/about`)** no existe: el menú enlaza a ella y da 404. Debería contar la misión, quién lo hace, cómo se financia, la política de imágenes y cómo colaborar.
- **Donaciones**: el botón «Hacer una donación» del pie y de la portada apunta a `#`. Falta elegir plataforma (Open Collective, GitHub Sponsors, Ko-fi…). El «Muro de Mecenas» está anunciado como «pronto».
- **Despliegue**: la web no está publicada. El dominio `museomundi.com` está elegido pero hay que confirmar que está comprado. Opciones: Vercel (lo natural con Next 16) o exportación estática (casi todo es estático salvo `proxy.ts`).
- **Recorrido**: el progreso con círculos solo cuenta la ruta 1; la ruta 2 se muestra sin progreso. Generalizar `JourneyProgress` a varias rutas y añadir la tercera cuando exista.
- **Artistas**: solo nombres, fechas, una frase y sus obras. Ideas: fichas propias por artista, filtros por época, búsqueda.
- **Portada**: la sección «Empieza aquí» solo presenta la ruta 1; podría presentar las dos rutas.
- **Compartir el ticket**: el componente `Ticket` está pensado para poder exportarse como imagen (mide todo en `cqi`), pero no hay botón de compartir.
- **Más idiomas**: la arquitectura lo permite (añadir el idioma a `locales`, `routes`, diccionarios y cápsulas), pero cada cápsula tendría que traducirse.
- **Página 404** propia, con el estilo del museo.

## Calidad y mantenimiento

- **Sin tests ni CI**: no hay pruebas automáticas ni GitHub Actions. Como mínimo, una acción que ejecute `pnpm lint` y `pnpm build` en cada pull request.
- **Auditoría de accesibilidad completa** (lectores de pantalla en los laboratorios, orden de foco, textos alternativos de las capas decorativas). `impeccable audit` es un buen punto de partida.
- **Peso de imágenes**: `public/works` ocupa unos 40 MB. Valorar AVIF, o servir solo los tamaños que se usan.
- **Rendimiento de las salas largas**: varias capas WebGL en una misma página (Barroco, Post-Impresionismo). Se pausan fuera de pantalla, pero conviene medir en móviles modestos.
- **Inconsistencia de nombres**: el laboratorio del Post-Impresionismo se llama «complementarios» en `movements.ts` y en la portada, y «Los puntos» en la sala. Unificar.

## Problemas conocidos

- **Límites de las APIs**: The Met bloquea durante un rato si se le pregunta muy seguido (devuelve una página HTML de Incapsula); Wikimedia devuelve 429. Los scripts esperan y reintentan, pero conviene no lanzar búsquedas en paralelo.
- **Next 16 + Turbopack en desarrollo**: un `@import` nuevo en `globals.css` se ignoró; por eso los CSS por página se importan desde la página.
- **Aviso de hidratación** en desarrollo al usar herramientas de captura (cambian `loading="lazy"` por `eager` antes de que cargue React). No ocurre en un navegador normal.
- **`AGENTS.md`**: `next dev` reescribe el bloque entre `BEGIN:nextjs-agent-rules` y `END`. Lo que se añada fuera de ese bloque se conserva.

## Material fuera del repositorio

En `C:\art` (carpeta de trabajo del fundador) hay cosas que no se suben y que alguien nuevo no tendrá:

- `.claude/skills/` y `skills-lock.json`: las skills de diseño (ver [`06-skills-y-agentes.md`](06-skills-y-agentes.md) para instalarlas).
- `museo-mundi-system-design/`: el sistema de diseño original generado con Claude Design (ya portado a `src/styles`).
- `docs/prompt-claude-design.md`: el encargo que se usó para ese sistema de diseño.
- `ref/`: capturas de webs de museos usadas como referencia (tienen derechos; no se suben).
