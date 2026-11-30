import type { Locale } from "@/i18n/config";

/** Cápsula del Rococó: 4 minutos de lectura, en orden. Primera parada de la Ruta 3. */
type L = Record<Locale, string>;

export const rococo = {
  readingMinutes: 5,
  hero: {
    work: "fragonard-carta",
    line: {
      es: "Ligereza, juego y colores de pastel.",
      en: "Lightness, play and pastel colours.",
    },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · De dónde viene: salir de Versalles hacia el salón íntimo. */
  before: {
    title: {
      es: "Antes, la sala era de piedra y <em>sombra</em>.",
      en: "Before, the room was stone and <em>shadow</em>.",
    },
    work: "la-tour-magdalena",
    paragraphs: [
      {
        es: "Durante el reinado de Luis XIV, el arte francés era solemne y grandioso: palacios de mármol, escenas heroicas y claroscuros pesados heredados del Barroco.",
        en: "During the reign of Louis XIV, French art was solemn and grand: marble palaces, heroic scenes and heavy chiaroscuro inherited from the Baroque.",
      },
      {
        es: "Cuando el rey murió en 1715, la nobleza dejó el enorme palacio de Versalles y volvió a París. En sus casas privadas las salas eran más pequeñas, con espejos, madera dorada y ventanas altas. Nadie quería ya solemnidad en la pared: querían luz, seda y conversación.",
        en: "When the king died in 1715, the nobility left the vast palace of Versailles and returned to Paris. In their private town houses the rooms were smaller, lined with mirrors, gilded panelling and tall windows. Nobody wanted solemnity on the wall anymore: they wanted light, silk and conversation.",
      },
      {
        es: "En esos salones mandaban por primera vez las mujeres mecenas y anfitrionas —como Madame de Pompadour o Madame Geoffrin—, que encargaban cuadros, porcelana y muebles pensados para vivir en ellos, no para intimidar al visitante.",
        en: "In those salons, women patrons and hosts — such as Madame de Pompadour and Madame Geoffrin — set the taste for the first time, commissioning paintings, porcelain and furniture meant to be lived with, not to intimidate visitors.",
      },
    ] as L[],
  },

  /** II · Zoom anclado: intimidad y pincelada rápida en Fragonard. */
  intimacy: {
    title: {
      es: "Un secreto a plena <em>luz</em>.",
      en: "A secret in full <em>daylight</em>.",
    },
    work: "fragonard-carta",
    zoomFocus: "52% 38%",
    paragraphs: [
      {
        es: "En el Barroco, los cuadros grandes estaban pensados para iglesias o salones de trono. El Rococó reduce el formato: obras como La carta de amor de Jean-Honoré Fragonard se pintan para gabinetes privados, donde el espectador se acerca a un palmo del lienzo.",
        en: "In the Baroque, huge canvases were made for churches or throne rooms. Rococo shrinks the scale: paintings like Jean-Honoré Fragonard’s The Love Letter were made for private cabinets, where the viewer steps close to the canvas.",
      },
      {
        es: "Acércate al vestido y a las flores: Fragonard trabaja <em>alla prima</em> (húmedo sobre húmedo, en una sola sesión), con pinceladas ágiles que sugieren encaje, seda y papel sin dibujar cada hilo. La rapidez del pincel es parte de la gracia.",
        en: "Look closely at the dress and flowers: Fragonard works <em>alla prima</em> (wet-on-wet, in a single sitting), with quick brushstrokes that suggest lace, silk and paper without drawing every thread. The speed of the brush is part of the charm.",
      },
    ] as L[],
  },

  /** II · La curva en S: pasos anclados sobre El tocador de Venus. */
  curve: {
    title: {
      es: "La línea recta <em>desaparece</em>.",
      en: "The straight line <em>disappears</em>.",
    },
    intro: {
      es: "El nombre «rococó» viene de rocaille, las conchas y piedras curvas que decoraban las grutas de los jardines. En pintura, esa misma curva sustituyó al orden rígido.",
      en: "The name “Rococo” comes from rocaille, the curved shells and stones that decorated garden grottoes. In painting, that same curve replaced rigid order.",
    },
    work: "boucher-venus",
    steps: [
      {
        title: { es: "Fuera el eje rígido", en: "Drop the rigid axis" },
        text: {
          es: "El Barroco y el Renacimiento ordenaban la escena con verticales firmes y simetría. El Rococó inclina el cuadro: nada se planta derecho.",
          en: "The Baroque and Renaissance anchored a scene with firm verticals and symmetry. Rococo tilts the picture: nothing stands stiffly upright.",
        },
      },
      {
        title: { es: "La línea de la belleza", en: "The line of beauty" },
        text: {
          es: "En 1753, el pintor William Hogarth llamó «línea de la belleza» a una curva suave en forma de S. El ojo disfruta recorriéndola porque nunca tropieza con una esquina.",
          en: "In 1753, the painter William Hogarth called a gentle S-curve the “line of beauty”. The eye enjoys following it because it never hits a sharp corner.",
        },
      },
      {
        title: { es: "Asimetría y ligereza", en: "Asymmetry and lightness" },
        text: {
          es: "François Boucher pintó El tocador de Venus en 1751 para Madame de Pompadour: cortinas, brazos, palomas y perlas giran en espirales suaves alrededor de la luz.",
          en: "François Boucher painted The Toilette of Venus in 1751 for Madame de Pompadour: curtains, arms, doves and pearls spiral gently around the light.",
        },
      },
    ] as { title: L; text: L }[],
  },

  /** III · Galería horizontal: del parque galante a la víspera de 1789. */
  salon: {
    title: {
      es: "El mundo cabe en un <em>salón</em>.",
      en: "The world fits in a <em>salon</em>.",
    },
    intro: {
      es: "Durante sesenta años, la pintura europea celebró el teatro, el amor discreto y el placer de mirar sin prisa.",
      en: "For sixty years, European painting celebrated theatre, quiet romance and the pleasure of looking without hurry.",
    },
    items: [
      {
        work: "watteau-fiesta",
        text: {
          es: "Antoine Watteau abrió el camino con la fête galante (fiesta galante): parejas vestidas de seda en un parque dorado, suspendidas en una tarde que parece a punto de terminar.",
          en: "Antoine Watteau opened the way with the fête galante: silk-clad couples in a golden park, suspended in an afternoon that feels about to end.",
        },
      },
      {
        work: "watteau-mezzetin",
        text: {
          es: "En Mezzetin (c. 1718–1720), un personaje del teatro italiano toca la guitarra solo frente a una estatua que le da la espalda. Debajo de la ligereza del Rococó siempre asoma un punto de melancolía.",
          en: "In Mezzetin (c. 1718–20), a character from Italian comedy plays his guitar alone before a statue with its back turned. Beneath Rococo lightness there is often a touch of melancholy.",
        },
      },
      {
        work: "boucher-uvas",
        text: {
          es: "Con Boucher, el campo se vuelve un escenario perfecto: pastores con mejillas rosadas, cielos celestes y ropa demasiado limpia para haber trabajado nunca.",
          en: "With Boucher, the countryside becomes a perfect stage: rosy-cheeked shepherds, sky-blue clouds and clothes far too clean for real work.",
        },
      },
      {
        work: "vigee-chatre",
        text: {
          es: "En 1789, el mismo año en que estalló la Revolución francesa, Élisabeth Vigée Le Brun pintó a la condesa de la Châtre en muselina blanca y sombrero de paja: la última luz serena antes de que todo cambiara.",
          en: "In 1789, the very year the French Revolution broke out, Élisabeth Vigée Le Brun painted the Comtesse de la Châtre in white muslin and a straw hat: the last calm light before everything changed.",
        },
      },
    ] as { work: string; text: L }[],
  },

  /** IV · El laboratorio: quitar el negro y descubrir la paleta pastel. */
  lab: {
    title: {
      es: "Quita el negro y aparece el <em>pastel</em>.",
      en: "Take out the black, and <em>pastel</em> appears.",
    },
    intro: {
      es: "En el Barroco las sombras se mezclaban con negro y tierra oscura. En el Rococó el pintor mezcla sus pigmentos con blanco: el carmín se vuelve rosa empolvado, el azul se aclara en celeste y la oscuridad desaparece.",
      en: "In the Baroque, shadows were mixed with black and dark earth. In Rococo, the painter mixes pigments with white: carmine turns to dusty rose, blue softens into sky, and darkness disappears.",
    },
    work: "boucher-uvas",
    labTitle: { es: "La paleta pastel", en: "The pastel palette" },
    label: {
      es: "Laboratorio: desliza la mezcla de luz del Barroco al Rococó o elige un pigmento pastel para verlo en el cuadro",
      en: "Lab: slide the light mix from Baroque to Rococo or pick a pastel pigment to highlight it in the painting",
    },
    hint: {
      es: "Desliza la luz o pulsa un pigmento para ver dónde vive en el cuadro. También funciona con las flechas del teclado.",
      en: "Slide the light or pick a pigment to see where it lives in the painting. Also works with keyboard arrow keys.",
    },
    mixLabel: { es: "Mezcla de blanco", en: "White mix" },
    baroqueEnd: { es: "Sombra barroca", en: "Baroque shadow" },
    rococoEnd: { es: "Luz rococó", en: "Rococo light" },
    allLabel: { es: "Cuadro entero", en: "Full painting" },
    swatches: [
      { id: "rose", name: { es: "Rosa empolvado", en: "Dusty rose" }, hex: "#d68c94" },
      { id: "sky", name: { es: "Azul celeste", en: "Sky blue" }, hex: "#82a9be" },
      { id: "cream", name: { es: "Crema dorado", en: "Warm cream" }, hex: "#e5cfa4" },
      { id: "celadon", name: { es: "Verde agua", en: "Celadon green" }, hex: "#89a385" },
    ] as { id: "rose" | "sky" | "cream" | "celadon"; name: L; hex: string }[],
  },

  /** V · De París a Europa: el cielo abierto de Venecia y las artes decorativas. */
  europe: {
    title: {
      es: "De París a Venecia: abrir el <em>techo</em>.",
      en: "From Paris to Venice: opening the <em>ceiling</em>.",
    },
    work: "tiepolo-armida",
    paragraphs: [
      {
        es: "El Rococó no fue solo pintura: fue un estilo total que unió arquitectura, porcelana, espejos, tapices y vestuario. Desde París viajó a Alemania, Austria, España e Italia, adaptándose a cada ciudad.",
        en: "Rococo was not only painting: it was a total style uniting architecture, porcelain, mirrors, tapestries and dress. From Paris it travelled to Germany, Austria, Spain and Italy, adapting to each city.",
      },
      {
        es: "En Venecia, Giovanni Battista Tiepolo llenó palacios e iglesias de cielos despejados, nubes rosadas y figuras suspendidas en el aire. Como en su jardín de Rinaldo y Armida, la gravedad parece desaparecer: todo flota en una luz de mañana.",
        en: "In Venice, Giovanni Battista Tiepolo filled palaces and churches with clear skies, rose-tinted clouds and figures suspended in mid-air. As in his garden of Rinaldo and Armida, gravity seems to vanish: everything floats in morning light.",
      },
    ] as L[],
  },

  /** VI · Lo que viene después: Neoclasicismo (Parada II de la Ruta 3). */
  next: {
    title: {
      es: "Hasta que Europa se cansó del <em>juego</em>.",
      en: "Until Europe grew tired of the <em>game</em>.",
    },
    text: {
      es: "A finales del siglo XVIII, aquel lujo íntimo empezó a parecer frívolo. Con las excavaciones de Pompeya y el empuje de la Ilustración, los pintores miraron de nuevo a Grecia y Roma: volvieron la línea recta, la austeridad y el deber.",
      en: "By the late eighteenth century, that intimate luxury began to look frivolous. With the excavations of Pompeii and the rise of the Enlightenment, painters looked back to Greece and Rome: straight lines, austerity and civic duty returned.",
    },
    stopLabel: { es: "Próxima parada, en preparación", en: "Next stop, in preparation" },
    stopOpen: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** VI · Ticket de la sala. */
  ticket: {
    title: {
      es: "Has recorrido la sala del <em>Rococó</em>.",
      en: "You have walked through the <em>Rococo</em> room.",
    },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala del Rococó", en: "Rococo room" },
    line: { es: "Ligereza, curva y colores de pastel.", en: "Lightness, curves and pastel colours." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
