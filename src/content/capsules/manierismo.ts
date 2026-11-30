import type { Locale } from "@/i18n/config";

/** Cápsula del Manierismo: 5 minutos de lectura, en orden. Tercera parada de la Ruta 4. */
type L = Record<Locale, string>;

export const manierismo = {
  readingMinutes: 5,
  hero: {
    work: "bronzino-joven",
    line: {
      es: "Cuando la perfección se vuelve elegancia extraña.",
      en: "When perfection turns into strange elegance.",
    },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · De dónde viene: después del equilibrio del Renacimiento. */
  before: {
    title: {
      es: "Cuando la perfección ya se había <em>logrado</em>.",
      en: "When perfection had already been <em>reached</em>.",
    },
    work: "carnevale-nacimiento",
    paragraphs: [
      {
        es: "Hacia 1520, el Renacimiento parecía haberlo resuelto todo: la perspectiva exacta, el volumen del cuerpo y el equilibrio tranquilo. Con Rafael recién muerto y Miguel Ángel en la cima, los pintores jóvenes se hicieron una pregunta difícil: ¿qué queda por inventar después de la perfección?",
        en: "Around 1520, the Renaissance seemed to have solved everything: exact perspective, bodily volume and calm balance. With Raphael newly dead and Michelangelo at his peak, younger painters faced a hard question: what is left to invent after perfection?",
      },
      {
        es: "Su respuesta fue pintar <em>alla maniera</em> («a la manera» de los grandes maestros), pero doblando las reglas a propósito: alargaron los cuellos y las manos, torcieron los cuerpos en espiral y cambiaron los colores naturales por tonos ácidos e irreales.",
        en: "Their answer was to paint <em>alla maniera</em> (“in the manner” of the great masters), while deliberately bending the rules: they stretched necks and hands, twisted bodies into spirals and traded natural colours for sharp, unreal hues.",
      },
      {
        es: "En el Manierismo ya no importa si una escena parece posible: importa que sea ingeniosa, elegante y capaz de sorprender a una corte culta.",
        en: "In Mannerism it no longer matters whether a scene looks physically possible: what matters is wit, elegance and the power to astonish a learned court.",
      },
    ] as L[],
  },

  /** II · Zoom anclado: cuerpos como llamas en El Greco. */
  flames: {
    title: {
      es: "Cuerpos como llamas hacia el <em>cielo</em>.",
      en: "Bodies like flames rising to the <em>sky</em>.",
    },
    work: "greco-vision",
    zoomFocus: "52% 45%",
    paragraphs: [
      {
        es: "En La visión de san Juan (c. 1608–1614), El Greco lleva el Manierismo al límite: san Juan alza los brazos con un torso imposiblemente largo, mientras las almas desnudas se estiran como llamas entre telas verdes, amarillas y carmesí.",
        en: "In The Vision of Saint John (c. 1608–14), El Greco pushes Mannerism to its limit: Saint John throws up his arms on an impossibly long torso while naked souls stretch like flames amid acid green, yellow and crimson drapery.",
      },
      {
        es: "No hay horizonte ni suelo firme: el espacio entero vibra como un sueño febril. Tres siglos después, en París, Pablo Picasso estudió este mismo cuadro antes de pintar Las señoritas de Aviñón (1907).",
        en: "There is no horizon and no solid floor: the entire space vibrates like a fever dream. Three centuries later in Paris, Pablo Picasso studied this very canvas before painting Les Demoiselles d’Avignon (1907).",
      },
    ] as L[],
  },

  /** III · Elegancia extraña: pasos anclados con zoom continuo suave sobre Bronzino. */
  pose: {
    title: {
      es: "Una calma que <em>inquieta</em>.",
      en: "A calm that feels <em>uncanny</em>.",
    },
    intro: {
      es: "Agnolo Bronzino fue el pintor oficial de la corte de los Médici en Florencia. En este Retrato de un joven (década de 1530), cada detalle parece perfecto… hasta que miras dos veces.",
      en: "Agnolo Bronzino was court painter to the Medici in Florence. In this Portrait of a Young Man (1530s), every detail looks flawless — until you look twice.",
    },
    work: "bronzino-joven",
    steps: [
      {
        title: { es: "Dedos de porcelana", en: "Porcelain fingers" },
        text: {
          es: "La mano que marca la página del libro de poemas tiene dedos larguísimos y pálidos, más propios de una escultura de marfil que de una persona real.",
          en: "The hand keeping a place in the book of poetry has impossibly long, pale fingers — closer to carved ivory than to real flesh.",
        },
      },
      {
        title: { es: "La máscara cortesana", en: "The courtly mask" },
        text: {
          es: "El joven mira de reojo, frío y distante, recortado en terciopelo negro. El Manierismo prefiere el autocontrol helado a la emoción abierta.",
          en: "The youth glances sideways, cool and aloof, silhouetted in sharp black velvet. Mannerism prefers icy self-control to open emotion.",
        },
      },
      {
        title: { es: "Un cuarto que observa", en: "A room that watches" },
        text: {
          es: "Caras grotescas talladas en la mesa y la silla nos miran desde la madera, mientras la arquitectura estrecha cierra el espacio sin dejar aire.",
          en: "Grotesque faces carved into the table and chair stare out from the wood, while the narrow architecture presses in with no air to spare.",
        },
      },
    ] as { title: L; text: L }[],
  },

  /** IV · Galería horizontal: tensión, espiral y artificio. */
  masters: {
    title: {
      es: "Tensión, espiral y <em>artificio</em>.",
      en: "Tension, spiral and <em>artifice</em>.",
    },
    intro: {
      es: "De Florencia a Venecia y Toledo, el Manierismo rompió la simetría renacentista con poses en espiral (figura serpentinata) y colores eléctricos.",
      en: "From Florence to Venice and Toledo, Mannerism broke Renaissance symmetry with spiralling poses (figura serpentinata) and electric colours.",
    },
    items: [
      {
        work: "greco-asuncion",
        text: {
          es: "En La Asunción de la Virgen (1577–1579), su primer gran encargo en Toledo, El Greco levanta un lienzo de cuatro metros donde los apóstoles gesticulan en torsión mientras la Virgen asciende rodeada de luz fría.",
          en: "In The Assumption of the Virgin (1577–79), his first major Toledo commission, El Greco fills a four-metre canvas with twisting apostles as the Virgin rises in cool light.",
        },
      },
      {
        work: "greco-cardenal",
        text: {
          es: "En el retrato del cardenal Fernando Niño de Guevara (c. 1600), una mano descansa suelta y la otra se agarra con nervios al brazo del sillón: toda la tensión psicológica cabe en dos dedos.",
          en: "In Cardinal Fernando Niño de Guevara (c. 1600), one hand rests loosely while the other grips the armrest in tension: an entire psychological portrait fits into two hands.",
        },
      },
      {
        work: "tintoretto-panes",
        text: {
          es: "En Venecia, Jacopo Tintoretto llenó El milagro de los panes y los peces de diagonales rápidas, cuerpos que giran en espiral y una luz teatral que anuncia ya el Barroco.",
          en: "In Venice, Jacopo Tintoretto filled The Miracle of the Loaves and Fishes with swift diagonals, spiralling bodies and theatrical light that already heralds the Baroque.",
        },
      },
      {
        work: "greco-vision",
        text: {
          es: "Al final de su vida, El Greco pintaba casi sin sombras oscuras ni anatomía clásica: pura energía espiritual hecha de color y línea vertical.",
          en: "Late in life, El Greco painted with almost no classical anatomy: pure spiritual energy made of colour and vertical rhythm.",
        },
      },
    ] as { work: string; text: L }[],
  },

  /** V · El laboratorio: estirar el canon clásico y enfriar el color. */
  lab: {
    title: {
      es: "Estira el canon y nace el <em>Manierismo</em>.",
      en: "Stretch the canon, and <em>Mannerism</em> is born.",
    },
    intro: {
      es: "El Renacimiento medía el cuerpo en unas 8 cabezas de alto. Los manieristas estiraron la proporción hasta 10 o más cabezas y sustituyeron los colores cálidos por tonos ácidos. Pruébalo sobre La Asunción de la Virgen de El Greco.",
      en: "The Renaissance measured the human body at about 8 heads tall. Mannerists stretched proportion to 10 or more heads and replaced warm hues with sharp, cool tones. Try it on El Greco’s Assumption of the Virgin.",
    },
    work: "greco-asuncion",
    labTitle: { es: "El canon elástico", en: "The elastic canon" },
    label: {
      es: "Laboratorio: ajusta el alargamiento de la proporción y la acidez del color sobre La Asunción de la Virgen de El Greco",
      en: "Lab: adjust vertical elongation and acid colour intensity on El Greco’s Assumption of the Virgin",
    },
    hint: {
      es: "Mueve los dos controles: observa cómo al pasar de 8 a 10,5 cabezas y enfriar la paleta cambia por completo la sensación de gravedad.",
      en: "Move both sliders: watch how going from 8 to 10.5 heads and cooling the palette completely changes the sense of gravity.",
    },
    stretchLabel: { es: "Proporción vertical", en: "Vertical proportion" },
    classicEnd: { es: "Renacimiento (8 cab.)", en: "Renaissance (8 heads)" },
    mannerEnd: { es: "Manierismo (10,5 cab.)", en: "Mannerism (10.5 heads)" },
    colourLabel: { es: "Tinte ácido", en: "Acid palette" },
    warmEnd: { es: "Tono cálido", en: "Warm tone" },
    acidEnd: { es: "Color eléctrico", en: "Electric colour" },
  },

  /** VI · Olvidados y redescubiertos por el siglo XX. */
  legacy: {
    title: {
      es: "No era un error: era <em>libertad</em>.",
      en: "It was not a flaw: it was <em>freedom</em>.",
    },
    work: "greco-cardenal",
    paragraphs: [
      {
        es: "Durante más de doscientos años, los críticos llamaron al Manierismo «arte artificial y decadente». A principios del siglo XX, algunos incluso afirmaron que El Greco alargaba sus figuras porque tenía astigmatismo.",
        en: "For more than two centuries, critics dismissed Mannerism as “artificial and decadent”. In the early twentieth century, some even claimed El Greco elongated his figures because he had astigmatism.",
      },
      {
        es: "Pero cuando llegaron los expresionistas y los cubistas, entendieron la verdad: si hubiera tenido un defecto visual, habría deformado todo por igual, y sus retratos demuestran que dominaba el dibujo exacto. Deformaba adrede para emocionar.",
        en: "Yet when Expressionists and Cubists arrived, they saw the truth: an eye defect would have distorted everything alike, and his portraits prove he mastered exact drawing. He distorted on purpose to move the viewer.",
      },
    ] as L[],
  },

  /** VII · Lo que viene después: Ukiyo-e (Parada IV de la Ruta 4). */
  next: {
    title: {
      es: "Al otro lado del mundo, el plano <em>manda</em>.",
      en: "Across the world, the flat plane <em>rules</em>.",
    },
    text: {
      es: "Mientras Europa debatía sobre perspectiva y anatomía, en el Japón del siglo XVII nacía un arte popular de estampas de madera sin sombras, recortadas en contornos negros y colores planos: el Ukiyo-e, las imágenes del mundo flotante.",
      en: "While Europe argued over perspective and anatomy, seventeenth-century Japan gave birth to a popular art of woodblock prints without shadows, carved in crisp black outlines and flat colour: Ukiyo-e, pictures of the floating world.",
    },
    stopLabel: { es: "Próxima parada, en preparación", en: "Next stop, in preparation" },
    stopOpen: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** VIII · Ticket de la sala. */
  ticket: {
    title: {
      es: "Has recorrido la sala del <em>Manierismo</em>.",
      en: "You have walked through the <em>Mannerism</em> room.",
    },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala del Manierismo", en: "Mannerism room" },
    line: { es: "Elegancia extraña, espiral y artificio.", en: "Strange elegance, spiral and artifice." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
