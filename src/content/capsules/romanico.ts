import type { Locale } from "@/i18n/config";

/** Cápsula del Románico: 5 minutos de lectura, en orden. Segunda parada de la Ruta 4. */
type L = Record<Locale, string>;

export const romanico = {
  readingMinutes: 5,
  hero: {
    work: "taull-pantocrator",
    line: {
      es: "Iglesias de piedra que enseñan con imágenes.",
      en: "Stone churches that teach with pictures.",
    },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · De dónde viene: de las cúpulas bizantinas a las iglesias de piedra de Europa. */
  before: {
    title: {
      es: "De las cúpulas de oro a la <em>piedra</em>.",
      en: "From golden domes to <em>stone</em>.",
    },
    work: "icono-hodegetria",
    paragraphs: [
      {
        es: "Entre los años 1000 y 1200, la Europa occidental se cubrió de iglesias nuevas con muros gruesos y arcos de medio punto —un estilo que siglos después llamaron «románico» por su parecido con la arquitectura de Roma.",
        en: "Between 1000 and 1200, western Europe filled with new churches built of thick walls and round arches — a style later called “Romanesque” for its echo of Roman building.",
      },
      {
        es: "Casi nadie fuera de los monasterios sabía leer latín. Por eso las paredes interiores y las portadas de piedra se convirtieron en libros abiertos: la pintura al <em>fresco</em> (pigmentos aplicados sobre cal húmeda) contaba historias a toda la aldea.",
        en: "Almost nobody outside monasteries could read Latin. So interior walls and stone portals became open books: <em>fresco</em> painting (pigments laid onto wet lime plaster) told stories to the whole village.",
      },
      {
        es: "Igual que en Bizancio, al pintor románico no le interesaba copiar la profundidad real: necesitaba siluetas claras, contornos negros y colores planos que se leyeran desde lejos a la luz de las velas.",
        en: "Just as in Byzantium, the Romanesque painter had no interest in copying real depth: what mattered were bold silhouettes, black outlines and flat colours readable from afar by candlelight.",
      },
    ] as L[],
  },

  /** II · Zoom anclado: el Tapiz de Bayeux como cómic medieval. */
  tapestry: {
    title: {
      es: "Un cómic de setenta <em>metros</em>.",
      en: "A seventy-metre <em>comic strip</em>.",
    },
    work: "bayeux-cometa",
    zoomFocus: "48% 42%",
    paragraphs: [
      {
        es: "Hacia 1070, pocos años después de la conquista normanda de Inglaterra, un taller bordó en lana sobre lino el Tapiz de Bayeux: una franja continua de casi setenta metros que narra toda la campaña escena tras escena.",
        en: "Around 1070, just after the Norman conquest of England, a workshop embroidered the Bayeux Tapestry in wool on linen: a continuous strip nearly seventy metres long telling the entire campaign scene by scene.",
      },
      {
        es: "Aquí arriba brilla el cometa Halley de 1066, señalado por una multitud asustada mientras un mensajero avisa al rey Harold. Textos en latín, gestos exagerados y franjas sin profundidad: la narrativa visual moderna nació en el siglo XI.",
        en: "Above, Halley’s Comet of 1066 blazes as a startled crowd points skyward and a messenger warns King Harold. Latin captions, expressive gestures and flat strips: modern visual storytelling was born in the eleventh century.",
      },
    ] as L[],
  },

  /** III · Leer un ábside: pasos anclados con zoom continuo suave sobre Taüll. */
  apse: {
    title: {
      es: "La geometría manda sobre la <em>carne</em>.",
      en: "Geometry rules over <em>flesh</em>.",
    },
    intro: {
      es: "En 1123, un pintor conocido solo como el Maestro de Taüll pintó el ábside de Sant Climent de Taüll, en los Pirineos. Es la obra cumbre de la pintura románica.",
      en: "In 1123, a painter known only as the Master of Taüll painted the apse of Sant Climent de Taüll in the Pyrenees. It is the summit of Romanesque painting.",
    },
    work: "taull-pantocrator",
    steps: [
      {
        title: { es: "Dentro de la mandorla", en: "Inside the mandorla" },
        text: {
          es: "Cristo aparece encerrado en una almendra luminosa llamada mandorla, flanqueado por las letras griegas Alfa y Omega: principio y fin de todas las cosas.",
          en: "Christ sits enclosed in a glowing almond shape called a mandorla, flanked by the Greek letters Alpha and Omega: the beginning and end of all things.",
        },
      },
      {
        title: { es: "Líneas negras y planos puros", en: "Black outlines and flat planes" },
        text: {
          es: "Los pliegues del manto, las cejas y los pómulos se convierten en curvas geométricas limpias. El azul lapislázuli, el ocre y el rojo tierra vibran sin necesidad de sombras.",
          en: "Drapery folds, brows and cheekbones turn into crisp geometric curves. Lapis blue, ochre and earth red vibrate without needing realistic shadows.",
        },
      },
      {
        title: { es: "Perspectiva jerárquica", en: "Hierarchical scale" },
        text: {
          es: "En el Románico el tamaño no mide la distancia, sino la importancia: la figura central domina toda la bóveda para que nadie dude quién preside el espacio.",
          en: "In Romanesque art size does not measure distance, but importance: the central figure commands the whole vault so nobody doubts who presides over the space.",
        },
      },
    ] as { title: L; text: L }[],
  },

  /** IV · Galería horizontal: paredes que cuentan historias. */
  stories: {
    title: {
      es: "Paredes que cuentan <em>historias</em>.",
      en: "Walls that tell <em>stories</em>.",
    },
    intro: {
      es: "De los Pirineos a Castilla y Normandía, los talleres románicos convirtieron muros y telas en relatos claros, directos y llenos de energía.",
      en: "From the Pyrenees to Castile and Normandy, Romanesque workshops turned walls and cloth into clear, direct, energetic stories.",
    },
    items: [
      {
        work: "pedret",
        text: {
          es: "En el ábside del Maestro de Pedret (c. 1100), la Virgen en majestad ocupa el centro de la bóveda mientras los Reyes Magos avanzan en fila por la franja de abajo.",
          en: "In the apse by the Master of Pedret (c. 1100), the Virgin in Majesty anchors the centre of the vault while the Magi process along the band below.",
        },
      },
      {
        work: "baudelio-lazaro",
        text: {
          es: "En la ermita de San Baudelio de Berlanga (c. 1129–1134), dos milagros distintos —el ciego y Lázaro— ocurren juntos en la misma pared, sin marcos que los separen.",
          en: "In the hermitage of San Baudelio de Berlanga (c. 1129–34), two distinct miracles — the blind man and Lazarus — unfold side by side on the same wall without frames.",
        },
      },
      {
        work: "baudelio-tentacion",
        text: {
          es: "En La tentación de Cristo, también de San Baudelio, los gestos de las manos y las franjas de color cuentan el diálogo entero sin necesidad de una sola palabra.",
          en: "In The Temptation of Christ, also from San Baudelio, hand gestures and horizontal bands of colour tell the entire dialogue without a single word.",
        },
      },
      {
        work: "bayeux-cometa",
        text: {
          es: "En el Tapiz de Bayeux, la acción avanza de izquierda a derecha en escenas encadenadas: reyes, soldados, barcos y presagios en el cielo.",
          en: "In the Bayeux Tapestry, the action moves left to right in linked scenes: kings, soldiers, ships and omens in the sky.",
        },
      },
    ] as { work: string; text: L }[],
  },

  /** V · El laboratorio: leer el muro narrativo viñeta a viñeta sobre Bayeux. */
  lab: {
    title: {
      es: "Lee la historia viñeta a <em>viñeta</em>.",
      en: "Read the story panel by <em>panel</em>.",
    },
    intro: {
      es: "Sin perspectiva ni profundidad, el arte románico organiza la escena en secuencia, de izquierda a derecha. Recorre estas cuatro viñetas del Tapiz de Bayeux (c. 1070) para ver cómo se leía una historia en el siglo XI.",
      en: "Without perspective or depth, Romanesque art organises a scene in sequence, left to right. Step through these four panels of the Bayeux Tapestry (c. 1070) to see how a story was read in the eleventh century.",
    },
    work: "bayeux-cometa",
    labTitle: { es: "El muro narrativo", en: "The storytelling wall" },
    label: {
      es: "Laboratorio: recorre en orden las cuatro viñetas del Tapiz de Bayeux para entender la narrativa secuencial románica",
      en: "Lab: step through the four panels of the Bayeux Tapestry to understand Romanesque sequential storytelling",
    },
    hint: {
      es: "Pulsa cada viñeta en orden o usa las flechas izquierda y derecha para recorrer la escena.",
      en: "Click each panel in order or use the left and right arrow keys to walk through the scene.",
    },
    allLabel: { es: "Franja entera", en: "Full strip" },
    allNote: {
      es: "Escenas 32 y 33 del Tapiz de Bayeux: el paso del cometa Halley en 1066 leído como aviso de la invasión normanda.",
      en: "Scenes 32 and 33 of the Bayeux Tapestry: the 1066 appearance of Halley’s Comet read as an omen of the Norman invasion.",
    },
    panels: [
      {
        id: "comet",
        name: { es: "I · El cometa", en: "I · The comet" },
        x: 0.27,
        y: 0.16,
        note: {
          es: "La inscripción latina dice «ISTI MIRANT STELLA» («Estos miran la estrella»): el cometa Halley aparece como una estrella con cola de fuego.",
          en: "The Latin caption reads “ISTI MIRANT STELLA” (“These men marvel at the star”): Halley’s Comet appears as a fiery-tailed star.",
        },
      },
      {
        id: "crowd",
        name: { es: "II · El asombro", en: "II · The crowd" },
        x: 0.25,
        y: 0.56,
        note: {
          es: "Los personajes se inclinan y levantan los dedos hacia el cielo: el gesto exagerado comunica el miedo al instante.",
          en: "Figures lean back and point upward: exaggerated gestures communicate fear at a glance.",
        },
      },
      {
        id: "harold",
        name: { es: "III · El rey Harold", en: "III · King Harold" },
        x: 0.67,
        y: 0.54,
        note: {
          es: "Separado por una torre, un mensajero entra en el palacio para advertir al rey Harold, que escucha inclinado en su trono.",
          en: "Separated by a tower, a messenger enters the palace to warn King Harold, who leans forward on his throne.",
        },
      },
      {
        id: "ships",
        name: { es: "IV · Los barcos fantasma", en: "IV · The ghost ships" },
        x: 0.68,
        y: 0.88,
        note: {
          es: "Justo debajo del trono, en el borde inferior, aparecen barcos vacíos: el futuro ataque de Guillermo el Conquistador ya acecha en los márgenes.",
          en: "Right beneath the throne, in the lower border, empty ships appear: William the Conqueror’s coming invasion already lurks in the margins.",
        },
      },
    ] as { id: string; name: L; x: number; y: number; note: L }[],
  },

  /** VI · El primer estilo europeo de las rutas de peregrinación. */
  pilgrimage: {
    title: {
      es: "El primer arte que cruzó <em>Europa</em>.",
      en: "The first art to cross <em>Europe</em>.",
    },
    work: "pedret",
    paragraphs: [
      {
        es: "Gracias a los monasterios y a los caminos de peregrinación —como el Camino de Santiago—, constructores y pintores viajaron de Francia a España, Italia e Inglaterra llevando los mismos modelos. Fue el primer estilo internacional desde el Imperio romano.",
        en: "Thanks to monasteries and pilgrimage roads — such as the Way of St James — builders and painters travelled across France, Spain, Italy and England carrying the same patterns. It was the first international style since the Roman Empire.",
      },
      {
        es: "Siglos más tarde, cuando Picasso visitó los frescos románicos de Cataluña en el museo de Barcelona, quedó fascinado por sus ojos frontales y sus líneas negras. Aquellas paredes del año 1100 ayudaron a inventar el arte moderno.",
        en: "Centuries later, when Picasso saw the Romanesque frescoes of Catalonia in Barcelona, he was spellbound by their frontal eyes and black outlines. Those walls from 1100 helped invent modern art.",
      },
    ] as L[],
  },

  /** VII · Lo que viene después: Manierismo (Parada III de la Ruta 4). */
  next: {
    title: {
      es: "Cuando la regla se estira hasta <em>romperse</em>.",
      en: "When the rule stretches until it <em>bends</em>.",
    },
    text: {
      es: "En nuestra ruta por los estilos que nunca se conformaron con copiar la realidad, saltamos ahora al siglo XVI: tras la perfección del Renacimiento, los pintores alargaron los cuerpos y enfriaron los colores en el Manierismo.",
      en: "On our route through styles that never settled for copying reality, we leap now to the sixteenth century: after Renaissance perfection, painters elongated bodies and cooled their colours in Mannerism.",
    },
    stopLabel: { es: "Próxima parada, en preparación", en: "Next stop, in preparation" },
    stopOpen: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** VIII · Ticket de la sala. */
  ticket: {
    title: {
      es: "Has recorrido la sala del <em>Románico</em>.",
      en: "You have walked through the <em>Romanesque</em> room.",
    },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala del Románico", en: "Romanesque room" },
    line: { es: "Piedra, fresco y muros que cuentan.", en: "Stone, fresco and walls that tell stories." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
