import type { Locale } from "@/i18n/config";

/** Cápsula del Simbolismo: 5 minutos de lectura, en orden. Quinta y última parada de la Ruta 3. */
type L = Record<Locale, string>;

export const simbolismo = {
  readingMinutes: 5,
  hero: {
    work: "bocklin-isla",
    line: {
      es: "Pintar sueños, mitos y lo que no se ve.",
      en: "Painting dreams, myths and the unseen.",
    },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · De dónde viene: volver la mirada hacia dentro tras el Realismo. */
  before: {
    title: {
      es: "No basta con pintar lo que se <em>ve</em>.",
      en: "Painting what you see is not <em>enough</em>.",
    },
    work: "daumier-vagon",
    paragraphs: [
      {
        es: "A finales del siglo XIX, el Realismo y la fotografía habían demostrado cómo retratar la calle, el trabajo y la vida moderna sin adornos. La ciencia parecía capaz de medirlo todo.",
        en: "By the late nineteenth century, Realism and photography had shown how to depict streets, labour and modern life without ornament. Science seemed able to measure everything.",
      },
      {
        es: "Pero para muchos poetas y pintores, ese mundo exacto dejaba fuera lo más hondo: los sueños, la melancolía, los mitos antiguos y el misterio de la muerte. En 1886, el poeta Jean Moréas publicó el <em>Manifiesto Simbolista</em>.",
        en: "Yet for many poets and painters, that exact world left out what mattered most: dreams, melancholy, ancient myths and the mystery of death. In 1886, the poet Jean Moréas published the <em>Symbolist Manifesto</em>.",
      },
      {
        es: "Su regla era sencilla y radical: el arte no debe describir una cosa, sino <em>sugerir</em> una idea. El cuadro se vuelve un enigma que cada espectador completa por dentro.",
        en: "Its rule was simple and radical: art should not describe a thing, but <em>suggest</em> an idea. The painting becomes a riddle that each viewer finishes inside.",
      },
    ] as L[],
  },

  /** II · Zoom anclado: el enigma en Edipo y la Esfinge de Moreau. */
  enigma: {
    title: {
      es: "Un cuadro que se lee como un <em>enigma</em>.",
      en: "A painting read like a <em>riddle</em>.",
    },
    work: "moreau-edipo",
    zoomFocus: "52% 40%",
    paragraphs: [
      {
        es: "Gustave Moreau pintó Edipo y la Esfinge en 1864 y desconcertó a todo París. En lugar de un combate violento, la criatura alada se aferra al pecho de Edipo mientras los dos se miran a los ojos en silencio.",
        en: "Gustave Moreau painted Oedipus and the Sphinx in 1864 and baffled all of Paris. Instead of a violent fight, the winged creature clings to Oedipus’s chest as the two lock eyes in silence.",
      },
      {
        es: "Moreau trabajaba sus lienzos como cofres de joyas: rocas irreales, armaduras, flores y huesos escondidos en las sombras. Decía no creer «ni en lo que toco ni en lo que veo; solo creo en lo que no veo y únicamente en lo que siento».",
        en: "Moreau worked his canvases like jewel boxes: unreal crags, armour, flowers and bones tucked into the shadows. He said he believed “neither in what I touch nor in what I see; I believe only in what I do not see, and solely in what I feel”.",
      },
    ] as L[],
  },

  /** III · El silencio de la isla: pasos anclados con zoom continuo sobre La isla de los muertos. */
  island: {
    title: {
      es: "Cinco veces el mismo <em>sueño</em>.",
      en: "Five times the same <em>dream</em>.",
    },
    intro: {
      es: "Entre 1880 y 1886, el pintor suizo Arnold Böcklin pintó cinco versiones de La isla de los muertos. Cuando se la encargaron, prometió «un cuadro para soñar».",
      en: "Between 1880 and 1886, the Swiss painter Arnold Böcklin painted five versions of Island of the Dead. When it was commissioned, he promised “a picture to dream over”.",
    },
    work: "bocklin-isla",
    steps: [
      {
        title: { es: "La barca silenciosa", en: "The silent boat" },
        text: {
          es: "Un remero cruza un agua quieta como un espejo con un ataúd y una figura envuelta en blanco. No sabemos quién murió ni de qué época viene la escena.",
          en: "An oarsman crosses mirror-still water with a coffin and a figure shrouded in white. We do not know who died or what century the scene belongs to.",
        },
      },
      {
        title: { es: "El muro de cipreses", en: "The wall of cypresses" },
        text: {
          es: "En el Mediterráneo, el ciprés es el árbol antiguo de los cementerios. Aquí se alza oscuro y vertical, cerrando la isla como un templo natural.",
          en: "Across the Mediterranean, the cypress is the ancient tree of cemeteries. Here it rises dark and vertical, sealing the island like a natural temple.",
        },
      },
      {
        title: { es: "Una isla que no existe", en: "An island on no map" },
        text: {
          es: "Las cámaras talladas en la roca no pertenecen a ningún lugar real. Böcklin quería un silencio tan hondo que un golpe en la puerta pudiera sobresaltar a quien lo mira.",
          en: "The chambers carved into the rock belong to no real place. Böcklin wanted a silence so deep that a knock on the door would startle anyone looking at it.",
        },
      },
    ] as { title: L; text: L }[],
  },

  /** IV · Galería horizontal: cuatro visiones del mundo interior. */
  dreams: {
    title: {
      es: "Soñar con los ojos <em>abiertos</em>.",
      en: "Dreaming with eyes <em>open</em>.",
    },
    intro: {
      es: "El Simbolismo no compartió un único estilo: compartió una obsesión por convertir el mito, el color y el silencio en paisajes del alma.",
      en: "Symbolism did not share a single style: it shared an obsession with turning myth, colour and silence into landscapes of the mind.",
    },
    items: [
      {
        work: "moreau-edipo",
        text: {
          es: "En Edipo y la Esfinge, Moreau convierte un mito griego en un duelo psicológico: la inteligencia humana frente al misterio del destino.",
          en: "In Oedipus and the Sphinx, Moreau turns a Greek myth into a psychological duel: human intelligence facing the mystery of fate.",
        },
      },
      {
        work: "redon-apolo",
        text: {
          es: "Tras veinte años dibujando solo en carbón negro («mis negros»), Odilon Redon estalló en color. En El carro de Apolo, los caballos del sol atraviesan un cielo dorado que roza la abstracción.",
          en: "After twenty years drawing only in black charcoal (“my blacks”), Odilon Redon burst into colour. In The Chariot of Apollo, the horses of the sun tear through a golden sky bordering on abstraction.",
        },
      },
      {
        work: "redon-nubes",
        text: {
          es: "En Nubes de flores (c. 1903), Redon usa el pastel para borrar la frontera entre botánica y sueño: el color ya no obedece a la realidad.",
          en: "In Flower Clouds (c. 1903), Redon uses pastel to erase the border between botany and dream: colour no longer obeys reality.",
        },
      },
      {
        work: "puvis-bosque",
        text: {
          es: "Pierre Puvis de Chavannes pintó El bosque sagrado con tonos mates y figuras detenidas, como un fresco antiguo sin tiempo. Gauguin, Seurat y el joven Picasso lo admiraron profundamente.",
          en: "Pierre Puvis de Chavannes painted The Sacred Grove in matte tones and still figures, like a timeless ancient fresco. Gauguin, Seurat and the young Picasso deeply admired it.",
        },
      },
    ] as { work: string; text: L }[],
  },

  /** V · El laboratorio: leer los símbolos en La isla de los muertos. */
  lab: {
    title: {
      es: "Cada detalle guarda un <em>secreto</em>.",
      en: "Every detail holds a <em>secret</em>.",
    },
    intro: {
      es: "Un cuadro simbolista no se explica de golpe: se descifra despacio. Toca los símbolos sobre La isla de los muertos o elige uno debajo para iluminarlo en la penumbra.",
      en: "A Symbolist painting does not explain itself at once: it is decoded slowly. Tap the symbols on Island of the Dead or choose one below to illuminate it in the dusk.",
    },
    work: "bocklin-isla",
    labTitle: { es: "El mapa de símbolos", en: "The map of symbols" },
    label: {
      es: "Laboratorio: selecciona uno de los cuatro símbolos sobre La isla de los muertos de Arnold Böcklin para iluminarlo y leer su significado",
      en: "Lab: select one of the four symbols on Arnold Böcklin’s Island of the Dead to illuminate it and read its meaning",
    },
    hint: {
      es: "Pulsa un símbolo en el cuadro o en los botones de abajo para aislarlo con luz suave. También funciona con teclado.",
      en: "Click a symbol on the painting or the buttons below to isolate it in soft light. Also works with keyboard.",
    },
    allLabel: { es: "Ver toda la isla", en: "See the whole island" },
    allNote: {
      es: "Böcklin nunca escribió una explicación cerrada: cada símbolo sugiere un viaje entre la vida y el silencio.",
      en: "Böcklin never wrote a closed explanation: each symbol suggests a crossing between life and silence.",
    },
    symbols: [
      {
        id: "figure",
        name: { es: "La figura blanca", en: "The white figure" },
        x: 0.45,
        y: 0.72,
        note: {
          es: "De pie junto al féretro, vestida de blanco en medio de la oscuridad: puede ser un alma, un doliente o la muerte misma.",
          en: "Standing beside the coffin, dressed in white amid darkness: it may be a soul, a mourner or death itself.",
        },
      },
      {
        id: "boat",
        name: { es: "El barquero", en: "The oarsman" },
        x: 0.36,
        y: 0.78,
        note: {
          es: "Un eco de Caronte, el barquero griego que cruzaba a los muertos hacia la otra orilla sobre aguas inmóviles.",
          en: "An echo of Charon, the Greek ferryman who rowed the dead across still waters to the far shore.",
        },
      },
      {
        id: "cypress",
        name: { es: "Los cipreses", en: "The cypresses" },
        x: 0.51,
        y: 0.42,
        note: {
          es: "Árboles eternamente verdes asociados al duelo desde la Antigüedad: apuntan al cielo como llamas oscuras.",
          en: "Evergreen trees tied to mourning since antiquity: they point skyward like dark flames.",
        },
      },
      {
        id: "tombs",
        name: { es: "Las puertas de piedra", en: "The stone portals" },
        x: 0.69,
        y: 0.54,
        note: {
          es: "Tumbas excavadas en el acantilado que esperan en silencio al recién llegado, sin nombre ni fecha.",
          en: "Tombs carved into the cliffside waiting in silence for the newcomer, with no name and no date.",
        },
      },
    ] as { id: string; name: L; x: number; y: number; note: L }[],
  },

  /** VI · El puente hacia el siglo XX. */
  legacy: {
    title: {
      es: "De los sueños al <em>Surrealismo</em>.",
      en: "From dreams to <em>Surrealism</em>.",
    },
    work: "puvis-sueno",
    paragraphs: [
      {
        es: "Aunque el Simbolismo duró poco como etiqueta, cambió el rumbo del siglo XX: demostró que un cuadro puede ser un mapa del inconsciente y no una ventana al exterior.",
        en: "Although Symbolism was brief as a label, it changed the course of the twentieth century: it proved a painting can be a map of the unconscious rather than a window onto the outside world.",
      },
      {
        es: "De sus colores soñados y sus silencios nacieron el Art Nouveau, el período azul de Picasso, el Expresionismo y —cuarenta años más tarde— los sueños pintados del Surrealismo.",
        en: "From its dreamed colours and silences grew Art Nouveau, Picasso’s Blue Period, Expressionism and — forty years later — the painted dreams of Surrealism.",
      },
    ] as L[],
  },

  /** VII · Lo que viene después: conecta la Ruta 3 con la Ruta 1 (Impresionismo). */
  next: {
    title: {
      es: "Mientras unos soñaban, otros salían al <em>sol</em>.",
      en: "While some dreamed, others stepped into the <em>sun</em>.",
    },
    text: {
      es: "En los mismos años en que los simbolistas miraban hacia dentro, en París otros pintores hacían justo lo contrario: salir al aire libre para atrapar la luz de un instante. Con ellos continúa la historia en el Impresionismo.",
      en: "In the very same years that Symbolists looked inward, other painters in Paris did the exact opposite: stepping outdoors to catch the light of a single moment. The story continues with them in Impressionism.",
    },
    stopLabel: { es: "Próxima parada, en preparación", en: "Next stop, in preparation" },
    stopOpen: { es: "Sigue el hilo en la Ruta 1", en: "Follow the thread in Route 1" },
  },

  /** VIII · Ticket de la sala. */
  ticket: {
    title: {
      es: "Has recorrido la sala del <em>Simbolismo</em>.",
      en: "You have walked through the <em>Symbolism</em> room.",
    },
    text: {
      es: "Con esta entrada completas la tercera ruta: de la razón a la tormenta. Queda guardada en tu navegador, sin cuentas ni correos.",
      en: "With this ticket you complete the third route: from reason to the storm. It stays saved in your browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala del Simbolismo", en: "Symbolism room" },
    line: { es: "Sueños, mitos y lo que no se ve.", en: "Dreams, myths and the unseen." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
