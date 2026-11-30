import type { Locale } from "@/i18n/config";

/** Cápsula del Antiguo Egipto: 3 a 5 minutos de lectura, en orden. Segunda sala de la segunda ruta. */

type L = Record<Locale, string>;

export const egipto = {
  readingMinutes: 5,
  hero: {
    work: "menna-caza",
    line: { es: "Pintar lo eterno, no lo que se ve.", en: "Painting the eternal, not what is seen." },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · Para la eternidad. */
  eternity: {
    title: { es: "Imágenes hechas para durar <em>siempre</em>.", en: "Images made to last <em>forever</em>." },
    work: "hatshepsut",
    paragraphs: [
      {
        es: "En el antiguo Egipto, una imagen no era un adorno: era una forma de seguir existiendo. Lo que se pintaba en una tumba acompañaba al difunto en la otra vida, por eso tenía que estar completo y claro.",
        en: "In ancient Egypt, an image was not decoration: it was a way of going on existing. What was painted in a tomb accompanied the dead into the afterlife, so it had to be complete and clear.",
      },
      {
        es: "Hatshepsut gobernó como faraón hacia 1473–1458 a. C. En esta estatua lleva el tocado de rayas y el faldellín de los reyes, con un cuerpo y un rostro de mujer. Sus sucesores intentaron borrar su memoria y destruyeron muchas de sus estatuas; esta se recompuso a partir de fragmentos.",
        en: "Hatshepsut ruled as pharaoh around 1473–1458 BC. In this statue she wears the striped headcloth and kilt of a king, with a woman's body and face. Her successors tried to erase her memory and smashed many of her statues; this one was pieced back together from fragments.",
      },
    ] as L[],
  },

  /** Zoom anclado: música y vida cotidiana en la tumba de Najt. */
  zoom: {
    title: {
      es: "Pintar para que la vida <em>siga</em>.",
      en: "Painting so life goes <em>on</em>.",
    },
    work: "nakht-banquete",
    zoomFocus: "52% 42%",
    paragraphs: [
      {
        es: "Las tumbas egipcias no eran lugares tristes: sus paredes guardaban música, banquetes, flores de loto y cosechas para que el difunto disfrutara de todo eso por siempre.",
        en: "Egyptian tombs were not gloomy places: their walls held music, banquets, lotus flowers and harvests so the dead could enjoy them forever.",
      },
      {
        es: "Acércate a estas músicas de la tumba de Najt (c. 1400–1390 a. C.): mientras las figuras solemnes siguen reglas estrictas, las bailarinas y músicas se permiten giros, perfiles sueltos y gestos llenos de ritmo.",
        en: "Step close to these musicians from the tomb of Nakht (c. 1400–1390 BC): while solemn figures obey strict rules, dancers and musicians allow themselves turns, lively profiles and rhythmic gestures.",
      },
    ] as L[],
  },

  /** II · El laboratorio del canon. */
  lab: {
    title: { es: "Una figura hecha de varias <em>vistas</em>.", en: "A figure made of several <em>views</em>." },
    intro: {
      es: "Los pintores egipcios no copiaban el cuerpo desde un solo punto de vista: tomaban de cada parte su vista más clara y las unían sobre una cuadrícula. Es Menna, escriba de los campos del faraón, cazando aves en los pantanos. Toca cada parte y activa la cuadrícula.",
      en: "Egyptian painters did not copy the body from a single viewpoint: they took the clearest view of each part and joined them on a grid. This is Menna, scribe of the pharaoh's fields, hunting birds in the marshes. Tap each part and switch on the grid.",
    },
    labTitle: { es: "El canon", en: "The canon" },
    label: { es: "Laboratorio: las vistas y la cuadrícula de una figura egipcia", en: "Lab: the views and the grid of an Egyptian figure" },
    gridLabel: { es: "Cuadrícula de 18 cuadros", en: "18-square grid" },
    partsLabel: { es: "Partes del cuerpo", en: "Parts of the body" },
    parts: [
      {
        id: "head",
        name: { es: "Cabeza", en: "Head" },
        text: { es: "De perfil: así se reconocen mejor la frente, la nariz y la boca.", en: "In profile: that way the brow, nose and mouth are easiest to read." },
        shape: { cx: 27.6, cy: 25.5, rx: 3.4, ry: 6 },
      },
      {
        id: "eye",
        name: { es: "Ojo", en: "Eye" },
        text: {
          es: "De frente, aunque la cara esté de perfil. Aquí, el de su esposa: los ojos de Menna fueron raspados a propósito, para dañar a la persona en el más allá.",
          en: "Frontal, even though the face is in profile. Here, his wife's: Menna's own eyes were scratched out on purpose, to harm him in the afterlife.",
        },
        shape: { cx: 16.6, cy: 29.6, rx: 1.4, ry: 2.2 },
      },
      {
        id: "shoulders",
        name: { es: "Hombros", en: "Shoulders" },
        text: { es: "De frente: se ven los dos hombros y los dos brazos enteros, sin que uno tape al otro.", en: "Frontal: both shoulders and both arms show in full, without one hiding the other." },
        shape: { cx: 27.8, cy: 31, rx: 6, ry: 3.4 },
      },
      {
        id: "legs",
        name: { es: "Piernas", en: "Legs" },
        text: { es: "De perfil y separadas, una delante de otra: la figura avanza y se mantiene firme a la vez.", en: "In profile and apart, one in front of the other: the figure strides forward and stands firm at once." },
        shape: { cx: 27.3, cy: 63, rx: 11, ry: 14 },
      },
    ],
    gridText: {
      es: "Dieciocho cuadros de la planta del pie al nacimiento del pelo: los hombros caen en el 16 y las rodillas en el 6. Con la misma cuadrícula, cualquier taller dibujaba figuras con las mismas proporciones.",
      en: "Eighteen squares from the sole of the foot to the hairline: the shoulders fall on line 16 and the knees on line 6. With the same grid, any workshop drew figures with the same proportions.",
    },
    sketch: {
      work: "senenmut-boceto",
      text: {
        es: "La cuadrícula era real. En este boceto sobre una lasca de piedra, un dibujante de hace 3500 años trazó primero la retícula y después la cabeza de Senenmut, el arquitecto de Hatshepsut.",
        en: "The grid was real. In this sketch on a flake of stone, a draughtsman 3,500 years ago first drew the grid and then the head of Senenmut, Hatshepsut's architect.",
      },
    },
  },

  /** III · El papiro: se desenrolla con el scroll. */
  papyrus: {
    title: { es: "Un libro para el <em>viaje</em>.", en: "A book for the <em>journey</em>." },
    work: "nesiamun-libro",
    paragraphs: [
      {
        es: "El Libro de los Muertos era un rollo de papiro con fórmulas para atravesar los peligros del más allá. Se enterraba junto al difunto. Este perteneció a Nesiamun, un sacerdote de Tebas, hace unos 3000 años.",
        en: "The Book of the Dead was a papyrus roll of spells for getting through the dangers of the afterlife. It was buried with the dead. This one belonged to Nesiamun, a priest in Thebes, about 3,000 years ago.",
      },
      {
        es: "Los jeroglíficos se leen hacia donde miran las figuras: si los pájaros y las personas miran a la derecha, se empieza por la derecha. Texto e imagen eran lo mismo: cada signo es un dibujo.",
        en: "Hieroglyphs are read towards the way the figures face: if the birds and people look right, you start from the right. Text and image were the same thing: every sign is a drawing.",
      },
    ] as L[],
  },

  /** IV · La vida, para siempre. */
  life: {
    title: { es: "La vida de todos los días, para <em>siempre</em>.", en: "Everyday life, <em>forever</em>." },
    paragraphs: [
      {
        es: "Las paredes de las tumbas se llenaban de vida cotidiana: cosechar, contar el grano, pescar, celebrar un banquete. Se pintaba en franjas horizontales, llamadas registros, que se leen como renglones.",
        en: "Tomb walls were filled with daily life: harvesting, counting grain, fishing, holding a banquet. It was painted in horizontal bands, called registers, which read like lines of text.",
      },
      {
        es: "Las tumbas también guardaban maquetas de madera, como esta panadería con cervecería de hace unos 4000 años: pequeños trabajadores que seguirían haciendo pan y cerveza para su dueño en la otra vida.",
        en: "Tombs also held wooden models, like this bakery and brewery from about 4,000 years ago: little workers who would go on making bread and beer for their owner in the afterlife.",
      },
    ] as L[],
    works: ["menna-cosecha", "meketre-panaderia"],
    registers: [
      { es: "Registro de arriba: medir el campo y segar el trigo.", en: "Top register: measuring the field and reaping the wheat." },
      { es: "Registro de abajo: trillar, aventar y anotar la cosecha.", en: "Bottom register: threshing, winnowing and recording the harvest." },
    ] as L[],
  },

  /** V · Lo que viene. */
  next: {
    title: { es: "Lo que viene <em>después</em>.", en: "What comes <em>next</em>." },
    text: {
      es: "Los griegos aprendieron de las estatuas egipcias: sus primeras figuras de piedra están de pie, rígidas, con un pie adelantado. Luego, poco a poco, el cuerpo empezará a moverse.",
      en: "The Greeks learned from Egyptian statues: their first stone figures stand upright and stiff, one foot forward. Then, little by little, the body will begin to move.",
    },
    stopLabel: { es: "Próxima parada, en preparación", en: "Next stop, in preparation" },
    stopOpen: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** VI · El ticket. */
  ticket: {
    title: { es: "Has recorrido la sala del <em>Antiguo Egipto</em>.", en: "You have walked through the <em>Ancient Egypt</em> room." },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala del Antiguo Egipto", en: "Ancient Egypt room" },
    line: { es: "Pintar lo eterno, no lo que se ve.", en: "Painting the eternal, not what is seen." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
