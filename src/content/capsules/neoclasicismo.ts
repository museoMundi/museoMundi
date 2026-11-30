import type { Locale } from "@/i18n/config";

/** Cápsula del Neoclasicismo: 4 minutos de lectura, en orden. Segunda parada de la Ruta 3. */
type L = Record<Locale, string>;

export const neoclasicismo = {
  readingMinutes: 5,
  hero: {
    work: "david-socrates",
    line: {
      es: "Vuelta a Grecia y Roma: orden, virtud y línea.",
      en: "Back to Greece and Rome: order, virtue and line.",
    },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · De dónde viene: reacción contra el lujo rococó + Pompeya y la Ilustración. */
  before: {
    title: {
      es: "Basta de juego: vuelve el <em>deber</em>.",
      en: "Enough play: <em>duty</em> returns.",
    },
    work: "fragonard-carta",
    paragraphs: [
      {
        es: "A mediados del siglo XVIII, el lujo pastel del Rococó empezó a parecer frívolo. Mientras los pensadores de la Ilustración hablaban de razón y leyes justas, las excavaciones de Herculano (1738) y Pompeya (1748) sacaron a la luz ciudades romanas enteras bajo la ceniza.",
        en: "By the mid-eighteenth century, the pastel luxury of Rococo began to feel frivolous. While Enlightenment thinkers spoke of reason and just laws, excavations at Herculaneum (1738) and Pompeii (1748) uncovered whole Roman towns beneath the ash.",
      },
      {
        es: "Europa volvió a mirar a Grecia y Roma, pero no como un capricho decorativo: el arte dejó de entretener a la corte para convertirse en ejemplo moral. Volvieron la línea recta, el perfil limpio y la calma de la piedra.",
        en: "Europe looked back to Greece and Rome, not as a decorative whim: art stopped entertaining the court and became a moral example. Straight lines, crisp outlines and the calm of stone returned.",
      },
      {
        es: "El filósofo Denis Diderot resumió el nuevo encargo a los pintores: hacer «amable la virtud y odioso el vicio». El cuadro debía educar al ciudadano antes que halagar al aristócrata.",
        en: "The philosopher Denis Diderot summed up the new brief for painters: to make “virtue attractive and vice odious”. Painting was meant to educate the citizen rather than flatter the aristocrat.",
      },
    ] as L[],
  },

  /** II · Zoom anclado: la Ilustración y el acabado liso en Lavoisier. */
  reason: {
    title: {
      es: "La luz de la <em>razón</em>.",
      en: "The light of <em>reason</em>.",
    },
    work: "david-lavoisier",
    zoomFocus: "54% 38%",
    paragraphs: [
      {
        es: "El Neoclasicismo nació junto a la Ilustración: la fe en que la ciencia, la medida y las leyes claras pueden mejorar el mundo. En 1788, David retrató a Antoine-Laurent Lavoisier —fundador de la química moderna— junto a su esposa Marie-Anne, que dibujaba los experimentos y traducía tratados científicos.",
        en: "Neoclassicism was born alongside the Enlightenment: the belief that science, measurement and clear laws can improve the world. In 1788, David painted Antoine-Laurent Lavoisier — founder of modern chemistry — beside his wife Marie-Anne, who drew his experiments and translated scientific treatises.",
      },
      {
        es: "Fíjate en los matraces de vidrio y las pilastras del fondo: no hay una pincelada suelta. A ese acabado pulido y sin huella del pincel la Academia lo llamó <em>fini</em>: la técnica debía borrarse para que solo hablara la claridad de la idea.",
        en: "Look at the glass flasks and the pilasters behind them: not a single loose brushstroke shows. The Academy called this polished, seamless finish <em>fini</em>: technique had to disappear so only the clarity of the idea spoke.",
      },
    ] as L[],
  },

  /** II · El friso de piedra: pasos anclados sobre La muerte de Sócrates. */
  frieze: {
    title: {
      es: "Un cuadro tallado como un <em>relieve</em>.",
      en: "A painting carved like a <em>relief</em>.",
    },
    intro: {
      es: "En 1787, dos años antes de la Revolución francesa, Jacques-Louis David pintó el final de Sócrates: condenado a beber veneno por sus ideas, elige obedecer la ley antes que huir.",
      en: "In 1787, two years before the French Revolution, Jacques-Louis David painted the end of Socrates: condemned to drink poison for his ideas, he chooses to obey the law rather than flee.",
    },
    work: "david-socrates",
    steps: [
      {
        title: { es: "El muro paralelo", en: "The parallel wall" },
        text: {
          es: "David cierra la escena con una pared de piedra plana, paralela al marco. Sin paisajes que distraigan, las figuras se alinean en fila como en un relieve griego.",
          en: "David closes the scene with a flat stone wall, parallel to the frame. With no landscape to distract, the figures line up across the front like a Greek relief.",
        },
      },
      {
        title: { es: "El gesto que manda", en: "The commanding gesture" },
        text: {
          es: "En el centro exacto, Sócrates señala hacia arriba mientras tiende la otra mano hacia la copa de cicuta. Ni siquiera mira al joven que se tapa el rostro al entregársela.",
          en: "At the exact centre, Socrates points upward while reaching for the cup of hemlock. He does not even look at the young man who hides his face as he hands it over.",
        },
      },
      {
        title: { es: "Razón frente a dolor", en: "Reason against grief" },
        text: {
          es: "La luz cae dura desde lo alto y recorta cada figura con precisión de mármol: a la izquierda, Platón medita inmóvil; a la derecha, los discípulos se rompen de dolor.",
          en: "Harsh light falls from above and carves every figure like marble: to the left, Plato sits motionless in thought; to the right, the disciples break down in grief.",
        },
      },
    ] as { title: L; text: L }[],
  },

  /** III · Galería horizontal: ciencia, mármol, mito y dibujo. */
  ideals: {
    title: {
      es: "El ideal en cuatro <em>formas</em>.",
      en: "The ideal in four <em>forms</em>.",
    },
    intro: {
      es: "El historiador Johann Winckelmann resumió el ideal clásico en cuatro palabras: «noble sencillez y serena grandeza». Así se vio en pintura y escultura.",
      en: "The historian Johann Winckelmann summed up the classical ideal in four words: “noble simplicity and quiet grandeur”. This is how it looked in paint and marble.",
    },
    items: [
      {
        work: "david-lavoisier",
        text: {
          es: "En 1788, David retrató al químico Antoine-Laurent Lavoisier junto a su esposa y colaboradora Marie-Anne. Entre matraces de vidrio y libros, la ciencia ocupa el lugar que antes tenían los reyes.",
          en: "In 1788, David painted the chemist Antoine-Laurent Lavoisier with his wife and scientific collaborator Marie-Anne. Amid glass flasks and books, science takes the place once held by kings.",
        },
      },
      {
        work: "canova-perseo",
        text: {
          es: "Antonio Canova talló su Perseo (1804–1806) siguiendo las proporciones del Apolo de Belvedere. El mármol blanco y pulido encarna la calma incluso en el instante de sostener la cabeza de Medusa.",
          en: "Antonio Canova carved his Perseus (1804–6) on the proportions of the Apollo Belvedere. Smooth white marble holds its calm even in the instant of lifting Medusa’s head.",
        },
      },
      {
        work: "kauffmann-telemaco",
        text: {
          es: "Angelica Kauffmann, una de las dos mujeres fundadoras de la Royal Academy de Londres, llevó los mitos de Homero al lienzo con gestos contenidos, telas claras y una arquitectura sobria.",
          en: "Angelica Kauffmann, one of the two women founding members of London’s Royal Academy, brought Homer’s myths to canvas with restrained gestures, clear drapery and sober architecture.",
        },
      },
      {
        work: "ingres-pastoret",
        text: {
          es: "Discípulo de David, Jean-Auguste-Dominique Ingres llevó la fe en la línea al extremo: «el dibujo es la probidad del arte». En su retrato del conde de Pastoret, ni una pincelada se sale del contorno.",
          en: "A pupil of David, Jean-Auguste-Dominique Ingres pushed faith in line to its limit: “drawing is the probity of art”. In his portrait of the Comte de Pastoret, not a single brushstroke strays outside the contour.",
        },
      },
    ] as { work: string; text: L }[],
  },

  /** IV · El laboratorio: el dibujo sostiene el cuadro. */
  lab: {
    title: {
      es: "Debajo del color, manda la <em>línea</em>.",
      en: "Beneath the colour, <em>line</em> rules.",
    },
    intro: {
      es: "Para David y sus discípulos, el color era secundario: un buen cuadro debía sostenerse entero solo con el dibujo. Quita el color de La muerte de Sócrates y comprueba si la escena sigue intacta.",
      en: "For David and his pupils, colour came second: a good painting had to hold together by drawing alone. Strip the colour from The Death of Socrates and see if the scene still stands.",
    },
    work: "david-socrates",
    labTitle: { es: "El dibujo manda", en: "Drawing rules" },
    label: {
      es: "Laboratorio: desliza entre el dibujo de contornos y el óleo terminado de La muerte de Sócrates, o activa la geometría clásica",
      en: "Lab: slide between the contour drawing and finished oil of The Death of Socrates, or toggle the classical geometry",
    },
    hint: {
      es: "Desliza del dibujo a tinta al óleo terminado y activa la geometría para ver el friso y los ejes. También funciona con teclado.",
      en: "Slide from ink drawing to finished oil and toggle geometry to see the frieze and axes. Also works with keyboard.",
    },
    mixLabel: { es: "Color sobre dibujo", en: "Colour over drawing" },
    drawingEnd: { es: "Solo dibujo", en: "Drawing only" },
    oilEnd: { es: "Óleo terminado", en: "Finished oil" },
    gridLabel: { es: "Ver geometría clásica", en: "Show classical geometry" },
  },

  /** V · El mito del mármol blanco y el arte de la república. */
  marble: {
    title: {
      es: "El mito del mármol <em>blanco</em>.",
      en: "The myth of white <em>marble</em>.",
    },
    work: "canova-perseo",
    paragraphs: [
      {
        es: "El Neoclasicismo se convirtió en el lenguaje oficial de las nuevas repúblicas y del Imperio de Napoleón: columnas, frontones y estatuas clásicas llenaron París, Londres y el recién nacido Washington.",
        en: "Neoclassicism became the official language of the new republics and Napoleon’s Empire: columns, pediments and classical statues filled Paris, London and the newly founded Washington.",
      },
      {
        es: "Pero hubo un malentendido fascinante: los neoclásicos creyeron que Grecia y Roma siempre habían sido de piedra blanca, porque los pigmentos originales se habían borrado con los siglos. De aquel error nació toda una estética de pureza y calma helada.",
        en: "Yet there was a fascinating misunderstanding: Neoclassicists believed Greece and Rome had always been pure white stone, because the original paint had worn away over the centuries. Out of that mistake grew an entire aesthetic of cool purity.",
      },
    ] as L[],
  },

  /** VI · Lo que viene después: Romanticismo (Parada III de la Ruta 3). */
  next: {
    title: {
      es: "Pero la razón no lo explica <em>todo</em>.",
      en: "Yet reason cannot explain <em>everything</em>.",
    },
    text: {
      es: "Tras las guerras de Napoleón y la llegada de las fábricas, una nueva generación se rebeló contra las reglas frías y los perfiles de mármol. El color suelto, la tormenta y la emoción volvieron a mandar: llegaba el Romanticismo.",
      en: "After Napoleon’s wars and the rise of factories, a new generation rebelled against cool rules and marble outlines. Loose colour, storms and raw feeling took over: Romanticism had arrived.",
    },
    stopLabel: { es: "Próxima parada, en preparación", en: "Next stop, in preparation" },
    stopOpen: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** VI · Ticket de la sala. */
  ticket: {
    title: {
      es: "Has recorrido la sala del <em>Neoclasicismo</em>.",
      en: "You have walked through the <em>Neoclassicism</em> room.",
    },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala del Neoclasicismo", en: "Neoclassicism room" },
    line: { es: "Orden, virtud y el triunfo de la línea.", en: "Order, virtue and the triumph of line." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
