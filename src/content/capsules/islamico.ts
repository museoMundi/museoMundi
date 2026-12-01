import type { Locale } from "@/i18n/config";

/**
 * Cápsula de Arte islámico: 4 o 5 minutos de lectura, en orden.
 * La idea: sin necesidad de figura humana en los espacios sagrados, la caligrafía, la geometría y el arabesco
 * vegetal construyen un orden infinito, desde los folios de Corán hasta el mihrab de Isfahán (1354) y la cerámica
 * de Iznik. Todas las obras proceden de The Met (CC0 / dominio público).
 */
type L = Record<Locale, string>;

export const islamico = {
  readingMinutes: 5,
  hero: {
    work: "islam-mihrab",
    line: {
      es: "Caligrafía, geometría y jardines eternos: cuando el orden del universo se vuelve belleza.",
      en: "Calligraphy, geometry and eternal gardens: when the order of the universe becomes beauty.",
    },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · La palabra como imagen: los folios de Corán. */
  before: {
    title: { es: "Primero fue la <em>palabra</em>.", en: "First came the <em>word</em>." },
    paragraphs: [
      {
        es: "Desde el siglo VII, en las mezquitas y los libros sagrados del mundo islámico se evitó representar figuras humanas o divinas. En su lugar, la escritura árabe se convirtió en el arte mayor: copiar el Corán era a la vez devoción y arquitectura sobre el papel.",
        en: "From the 7th century on, mosques and sacred books across the Islamic world avoided human or divine figures. Instead, Arabic calligraphy became the highest visual art: copying the Qur’an was at once devotion and architecture on paper.",
      },
      {
        es: "Cada letra se medía con el punto en rombo que deja la punta cortada del cálamo de caña. Sobre el papel, la tinta negra y el oro marcan pausas, versículos y medallones: la página entera respira con el ritmo de la lectura.",
        en: "Every letter was proportioned by the diamond-shaped dot left by the cut reed pen. On the page, black ink and gold mark pauses, verses and marginal medallions: the whole sheet breathes with the rhythm of recitation.",
      },
    ] as L[],
    works: ["islam-coran-oro", "islam-coran-siglo14"],
  },

  /** II · Zoom anclado: el mihrab de Isfahán (1354–1355). */
  zoom: {
    title: { es: "Un muro entero de <em>mosaico</em>.", en: "An entire wall of cut <em>tile</em>." },
    work: "islam-mihrab",
    zoomFocus: "50% 42%",
    paragraphs: [
      {
        es: "En 1354, para la madraza Imami de Isfahán (Irán), un taller levantó este mihrab —el nicho que señala la dirección de La Meca— de casi tres metros y medio de alto y más de dos toneladas de peso.",
        en: "In 1354, for the Madrasa Imami in Isfahan (Iran), a workshop built this mihrab—the niche pointing toward Mecca—nearly three and a half metres tall and weighing over two tonnes.",
      },
      {
        es: "No está pintado sobre baldosas cuadradas: cada curva blanca, turquesa, ocre o cobalto es una pieza de cerámica vidriada cortada a mano y encajada en mortero. Tres escrituras distintas, tallos florales y arcos conviven en una sola superficie.",
        en: "It is not painted onto square tiles: every white, turquoise, ochre and cobalt curve is a hand-cut piece of glazed ceramic fitted into mortar. Three different scripts, scrolling blossoms and pointed arches meet on a single surface.",
      },
    ] as L[],
  },

  /** III · Geometría y jardín: de El Cairo y Kashan a Iznik. */
  ceramics: {
    title: { es: "Estrellas de mármol y jardines de <em>Iznik</em>.", en: "Marble stars and gardens of <em>Iznik</em>." },
    marble: "islam-panel-mameluco",
    starTile: "islam-azulejo-estrella",
    dishes: ["islam-iznik-plato", "islam-iznik-azul"],
    paragraphs: [
      {
        es: "La misma geometría que ordena un panel de mármol en El Cairo del siglo XV da forma a los azulejos estrellados de reflejo metálico de Kashan, en Irán. Los patrones no tienen marco ni centro único: sugieren un orden que podría seguir creciendo sin fin.",
        en: "The same geometry that organises a 15th-century marble wall panel in Cairo shapes the star-shaped lusterware tiles of Kashan in Iran. The patterns have no single centre or end: they suggest an order that could expand forever.",
      },
      {
        es: "En el siglo XVI, en los hornos otomanos de Iznik (Turquía), los ceramistas llevaron ese rigor a la cerámica blanca de pasta vítrea: tulipanes, claveles y hojas dentadas en azul cobalto, turquesa y rojo coral bajo un vidriado tan claro como el agua.",
        en: "In the 16th century, at the Ottoman kilns of Iznik (Turkey), potters brought that precision to white stonepaste ceramics: tulips, carnations and serrated leaves in cobalt blue, turquoise and coral red under a glaze as clear as water.",
      },
    ] as L[],
  },

  /** El laboratorio: construir un patrón de estrella solo con compás y regla. */
  lab: {
    title: { es: "Una estrella hecha solo con <em>compás</em> y regla.", en: "A star built with <em>compass</em> and straightedge." },
    intro: {
      es: "Los maestros artesanos no usaban transportador ni medidas en centímetros: partían de un círculo trazado con compás, lo dividían con intersecciones y unían los puntos con una regla sin graduar. Avanza paso a paso para ver cómo nace una estrella islámica y se repite en un mosaico infinito.",
      en: "Master artisans used neither protractors nor rulers with numbers: they began with a compass circle, divided it by intersections and connected the points with an unmarked straightedge. Step through the construction to see how an Islamic star emerges and tiles into an endless mosaic.",
    },
    labTitle: { es: "La geometría", en: "Geometry" },
    label: {
      es: "Laboratorio: construir un patrón geométrico islámico de estrella con compás y regla",
      en: "Lab: constructing an Islamic geometric star pattern with compass and straightedge",
    },
    hint: {
      es: "Avanza por los 5 pasos o cambia el número de puntas (8, 10 o 12). También puedes usar las flechas del teclado.",
      en: "Step through the 5 stages or switch the number of points (8, 10 or 12). You can also use the arrow keys.",
    },
    stepLabels: [
      { es: "1 · Círculo", en: "1 · Circle" },
      { es: "2 · Divisiones", en: "2 · Divisions" },
      { es: "3 · Polígonos", en: "3 · Polygons" },
      { es: "4 · Estrella", en: "4 · Star" },
      { es: "5 · Mosaico", en: "5 · Mosaic" },
    ] as L[],
    stepNotes: [
      { es: "Todo empieza con una punta de compás: un círculo perfecto define la escala del patrón.", en: "Everything begins with the point of a compass: a single circle sets the scale of the pattern." },
      { es: "Arcos y diámetros dividen la circunferencia en partes iguales, sin medir ningún ángulo.", en: "Arcs and diameters divide the circumference into equal parts, without measuring a single angle." },
      { es: "La regla une los cortes del compás y forma polígonos girados uno sobre otro.", en: "The straightedge links the compass intersections into rotated overlapping polygons." },
      { es: "De los cruces interiores brota la estrella y sus pétalos; el andamio oculto sostiene cada ángulo.", en: "From the inner crossings the star and its petals emerge; the hidden scaffold holds every angle." },
      { es: "Al repetir el módulo lado a lado, la estrella se entrelaza en un muro sin principio ni fin.", en: "Repeated side by side, the star interlocks into a wall with no beginning and no end." },
    ] as L[],
    symmetryLabel: { es: "Simetría", en: "Symmetry" },
    pointsUnit: { es: "puntas", en: "points" },
    showGuides: { es: "Ver compás y regla", en: "Show compass & lines" },
    prev: { es: "Anterior", en: "Previous" },
    next: { es: "Siguiente", en: "Next" },
  },

  /** Lo que viene. */
  next: {
    title: { es: "Mientras tanto, piedra y <em>arco</em> en Europa.", en: "Meanwhile, stone and <em>arch</em> in Europe." },
    text: {
      es: "Al norte del Mediterráneo, el Románico levantaba iglesias de piedra con muros pintados para enseñar historias bíblicas, mientras a través de al-Ándalus y Sicilia circulaban arcos, matemáticas y cerámica vidriada.",
      en: "North of the Mediterranean, Romanesque builders raised stone churches with painted walls to teach biblical stories, while arches, mathematics and glazed ceramics travelled across al-Andalus and Sicily.",
    },
    stopLabel: { es: "Próxima sala, en preparación", en: "Next room, in preparation" },
    stopOpen: { es: "Siguiente sala", en: "Next room" },
  },

  /** El ticket. */
  ticket: {
    title: { es: "Has recorrido la sala de <em>Arte islámico</em>.", en: "You have walked through the <em>Islamic art</em> room." },
    text: {
      es: "El museo te sella la entrada con una estrella de ocho puntas. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket with an eight-pointed star. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala de Arte islámico", en: "Islamic art room" },
    line: { es: "Cobalto, cálamo y compás.", en: "Cobalt, reed pen and compass." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
