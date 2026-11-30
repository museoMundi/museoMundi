import type { Locale } from "@/i18n/config";

/** Cápsula del Arte bizantino: 5 minutos de lectura, en orden. Primera parada de la Ruta 4. */
type L = Record<Locale, string>;

export const bizantino = {
  readingMinutes: 5,
  hero: {
    work: "icono-hodegetria",
    line: {
      es: "Fondo de oro: en el cielo no hay sombras.",
      en: "Gold backgrounds: there are no shadows in heaven.",
    },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · De dónde viene: de la ilusión romana al espacio sagrado de Constantinopla. */
  before: {
    title: {
      es: "Cuando la pared dejó de ser una <em>ventana</em>.",
      en: "When the wall stopped being a <em>window</em>.",
    },
    work: "boscoreale",
    paragraphs: [
      {
        es: "Los pintores romanos sabían imitar la profundidad: abrían ventanas pintadas en los muros con columnas, jardines y sombras. Pero en el año 330, el emperador Constantino trasladó la capital del Imperio a Constantinopla —la antigua Bizancio— y el cristianismo cambió el sentido de las imágenes.",
        en: "Roman painters knew how to imitate depth: they painted open windows on walls with columns, gardens and shadows. Yet in 330, Emperor Constantine moved the capital to Constantinople — ancient Byzantium — and Christianity changed what images were for.",
      },
      {
        es: "El arte bizantino no «olvidó» pintar sombras ni paisajes: decidió prescindir de ellos. Si una imagen representaba el mundo eterno, no debía parecer una habitación terrestre con suelo y mediodía.",
        en: "Byzantine art did not “forget” how to paint shadows or landscapes: it chose to leave them behind. If an image showed an eternal realm, it should not look like an earthly room at noon.",
      },
      {
        es: "Durante más de mil años, hasta la caída de Constantinopla en 1453, los artistas bizantinos crearon un lenguaje reconocible al instante: figuras frontales, colores intensos y un fondo de oro puro que detiene el tiempo.",
        en: "For more than a thousand years, until the fall of Constantinople in 1453, Byzantine artists forged a language recognised at a glance: frontal figures, rich pigments and a ground of pure gold that holds time still.",
      },
    ] as L[],
  },

  /** II · Zoom anclado: Justiniano en San Vital de Rávena y las teselas de oro. */
  gold: {
    title: {
      es: "En el cielo no hay <em>sombras</em>.",
      en: "There are no <em>shadows</em> in heaven.",
    },
    work: "ravena-justiniano",
    zoomFocus: "50% 42%",
    paragraphs: [
      {
        es: "Hacia el año 547, en la basílica de San Vital en Rávena, los talleres imperiales retrataron al emperador Justiniano rodeado de obispos y soldados. Todos miran de frente, tienen la misma altura y sus pies apenas rozan el suelo: no importa dónde están, sino qué representan.",
        en: "Around 547, in the Basilica of San Vitale in Ravenna, imperial workshops portrayed Emperor Justinian flanked by bishops and soldiers. Everyone faces forward at the same height, feet barely touching the ground: what matters is not where they stand, but what they represent.",
      },
      {
        es: "El cielo y la pared entera se cubren con <em>teselas de oro</em>: cubos diminutos de vidrio transparente con una lámina de pan de oro dentro. Los artesanos las incrustaban ligeramente inclinadas para que, al moverse con una vela por la iglesia, el muro entero pareciera respirar luz.",
        en: "The entire background is clad in <em>gold tesserae</em>: tiny cubes of clear glass sandwiching a leaf of real gold. Craftspeople set them at slight angles so that, as a viewer walked through the church by candlelight, the whole wall seemed to breathe light.",
      },
    ] as L[],
  },

  /** III · Cómo se lee un icono: pasos anclados con zoom continuo sobre la Hodegetria. */
  icon: {
    title: {
      es: "Un rostro que no posa: te <em>mira</em>.",
      en: "A face that does not pose: it <em>looks</em> at you.",
    },
    intro: {
      es: "La palabra «icono» viene del griego eikón (imagen). Este icono del siglo XIII sigue un modelo famoso llamado Hodegetria —«la que muestra el camino»— donde cada gesto tiene un significado preciso.",
      en: "The word “icon” comes from the Greek eikón (image). This thirteenth-century icon follows a famous model called Hodegetria — “she who shows the way” — where every gesture carries an exact meaning.",
    },
    work: "icono-hodegetria",
    steps: [
      {
        title: { es: "La mano que señala", en: "The pointing hand" },
        text: {
          es: "La Virgen no mira al Niño, sino directamente hacia quien reza delante del icono. Su mano derecha señala a Cristo: ella no es el destino, es quien indica el camino.",
          en: "The Virgin does not look at the Child, but straight at the viewer standing before the icon. Her right hand points to Christ: she is not the destination, she shows the way.",
        },
      },
      {
        title: { es: "Ojos grandes, silencio", en: "Large eyes, silence" },
        text: {
          es: "Las proporciones se estilizan a propósito: ojos enormes abiertos hacia lo eterno, nariz larga y boca pequeña para sugerir quietud y recogimiento.",
          en: "Proportions are deliberately stylised: huge eyes open to eternity, a slender nose and a small mouth suggesting stillness and silence.",
        },
      },
      {
        title: { es: "Luz tejida en oro", en: "Light woven in gold" },
        text: {
          es: "Los trazos dorados sobre el manto —llamados crisografía— no imitan el sol de una ventana: representan una luz interior que nace de las propias figuras.",
          en: "The fine golden lines across the robes — called chrysography — do not imitate sunlight from a window: they represent an inner light radiating from the figures themselves.",
        },
      },
    ] as { title: L; text: L }[],
  },

  /** IV · Galería horizontal: mosaico, esmalte y marfil. */
  treasures: {
    title: {
      es: "Oro, vidrio y <em>marfil</em>.",
      en: "Gold, glass and <em>ivory</em>.",
    },
    intro: {
      es: "El brillo bizantino no vivía solo en las cúpulas gigantes: también viajaba en pequeños iconos portátiles, esmaltes y marfiles tallados al milímetro.",
      en: "Byzantine radiance did not live only in vast domes: it also travelled in small portable icons, enamels and ivory carved to the millimetre.",
    },
    items: [
      {
        work: "ravena-justiniano",
        text: {
          es: "En San Vital de Rávena, el manto de Justiniano es de púrpura de Tiro, un tinte tan caro que estaba reservado al emperador. El poder político y el sagrado comparten el mismo fondo de oro.",
          en: "At San Vitale in Ravenna, Justinian wears Tyrian purple, a dye so costly it was reserved for the emperor. Political and sacred power share the same gold ground.",
        },
      },
      {
        work: "santa-sofia-deesis",
        text: {
          es: "En el mosaico de la Déesis de Santa Sofía (c. 1261), el arte bizantino tardío suaviza el rostro de Cristo con miles de teselas minúsculas: la majestad se vuelve compasión.",
          en: "In Hagia Sophia’s Deesis mosaic (c. 1261), late Byzantine art softens Christ’s face with thousands of tiny tesserae: majesty turns into compassion.",
        },
      },
      {
        work: "bizantino-esmalte",
        text: {
          es: "En el esmalte cloisonné (c. 1100), finísimos hilos de oro dibujan las celdas y se rellenan con vidrio de colores fundido al horno: una pintura hecha literalmente de metal y cristal.",
          en: "In cloisonné enamel (c. 1100), hair-thin strips of gold form tiny cells filled with coloured glass fused in a kiln: a painting made literally of metal and glass.",
        },
      },
      {
        work: "bizantino-marfil",
        text: {
          es: "Tallado en un bloque pequeño de marfil entre los siglos X y XI, este icono cabía en una mano: la misma composición solemne de una basílica, reducida para un altar privado.",
          en: "Carved from a small plaque of ivory in the tenth or eleventh century, this icon fit in one hand: the same solemn composition of a basilica, scaled down for a private altar.",
        },
      },
    ] as { work: string; text: L }[],
  },

  /** V · El laboratorio: inclinar la luz sobre el fondo de oro. */
  lab: {
    title: {
      es: "Inclina la luz sobre el <em>oro</em>.",
      en: "Tilt the light across the <em>gold</em>.",
    },
    intro: {
      es: "En una iglesia bizantina, el oro no era un color amarillo plano: reflejaba cada llama en movimiento. Mueve la luz sobre este icono para ver cómo el pan de oro y los trazos dorados despiertan mientras los rostros permanecen serenos.",
      en: "In a Byzantine church, gold was never a flat yellow paint: it caught every moving flame. Move the light across this icon to see how the gold leaf and gilded highlights awaken while the faces stay calm.",
    },
    work: "icono-hodegetria",
    labTitle: { es: "El fondo de oro", en: "The gold ground" },
    label: {
      es: "Laboratorio: mueve el ángulo de la luz sobre el icono bizantino para ver brillar el fondo de oro y las teselas",
      en: "Lab: move the angle of light across the Byzantine icon to watch the gold ground and tesserae gleam",
    },
    hint: {
      es: "Mueve el puntero sobre el icono, desliza el ángulo de la luz o alterna entre oro vivo y fondo plano.",
      en: "Move your pointer over the icon, slide the light angle or switch between living gold and flat ground.",
    },
    angleLabel: { es: "Ángulo de la luz", en: "Angle of light" },
    leftEnd: { es: "Izquierda", en: "Left" },
    rightEnd: { es: "Derecha", en: "Right" },
    goldOn: { es: "Oro vivo", en: "Living gold" },
    goldOff: { es: "Sin brillo metálico", en: "Flat pigment" },
  },

  /** VI · La crisis iconoclasta y mil años de herencia. */
  legacy: {
    title: {
      es: "Un arte que sobrevivió a su propia <em>prohibición</em>.",
      en: "An art that survived its own <em>ban</em>.",
    },
    work: "santa-sofia-deesis",
    paragraphs: [
      {
        es: "Entre los siglos VIII y IX, el Imperio vivió la crisis <em>iconoclasta</em>: durante más de un siglo se prohibió fabricar imágenes sagradas por miedo a que se adorara el objeto en lugar de lo divino, y miles de mosaicos e iconos fueron destruidos.",
        en: "In the eighth and ninth centuries, the Empire went through the <em>Iconoclastic</em> crisis: for over a century sacred images were banned for fear of worshipping the object itself, and thousands of mosaics and icons were destroyed.",
      },
      {
        es: "Cuando los iconos volvieron en el año 843, su estilo se volvió aún más venerado y viajó de Constantinopla a Rusia, Grecia, los Balcanes y la Venecia de San Marcos. Incluso siglos después, el oro plano de Gustav Klimt seguiría bebiendo de Rávena.",
        en: "When icons returned in 843, their style grew even more revered and travelled from Constantinople to Russia, Greece, the Balkans and Venice’s St Mark’s. Centuries later, Gustav Klimt’s flat gold still drew straight from Ravenna.",
      },
    ] as L[],
  },

  /** VII · Lo que viene después: Románico (Parada II de la Ruta 4). */
  next: {
    title: {
      es: "De las cúpulas de oro a la <em>piedra</em>.",
      en: "From golden domes to <em>stone</em>.",
    },
    text: {
      es: "Mientras Bizancio brillaba en Oriente, en la Europa occidental del año 1000 las iglesias se levantaban con muros gruesos de piedra. Allí la pintura abandonó el oro por colores de tierra para contar historias en las paredes: llegaba el Románico.",
      en: "While Byzantium shone in the East, in western Europe around the year 1000 churches rose with thick stone walls. There painting traded gold for earth pigments to tell stories across the stone: the Romanesque had arrived.",
    },
    stopLabel: { es: "Próxima parada, en preparación", en: "Next stop, in preparation" },
    stopOpen: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** VIII · Ticket de la sala. */
  ticket: {
    title: {
      es: "Has recorrido la sala de <em>Arte bizantino</em>.",
      en: "You have walked through the <em>Byzantine art</em> room.",
    },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala de Arte bizantino", en: "Byzantine art room" },
    line: { es: "Fondo de oro: en el cielo no hay sombras.", en: "Gold grounds: there are no shadows in heaven." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
