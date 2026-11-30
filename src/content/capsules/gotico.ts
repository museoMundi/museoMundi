import type { Locale } from "@/i18n/config";

/** Cápsula del Gótico: 3 a 5 minutos de lectura, en orden. Última sala de la segunda ruta. */

type L = Record<Locale, string>;

export const gotico = {
  readingMinutes: 5,
  hero: {
    work: "rosa-chartres",
    line: { es: "Los muros se abren y entra la luz.", en: "Walls open up and light comes in." },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · Cómo se abre un muro: el corte de la iglesia, paso a paso con el scroll. */
  walls: {
    title: { es: "Cómo se abre un <em>muro</em>.", en: "How to open a <em>wall</em>." },
    intro: {
      es: "Hacia 1140, el abad Suger reconstruyó la cabecera de su iglesia de Saint-Denis, cerca de París, con ventanales enormes: quería que la luz llenara el templo. Para lograrlo, los constructores cambiaron la forma de sostener el techo.",
      en: "Around 1140, Abbot Suger rebuilt the choir of his church at Saint-Denis, near Paris, with huge windows: he wanted light to fill the building. To achieve it, builders changed the way the roof was held up.",
    },
    steps: [
      {
        title: { es: "Muros gruesos", en: "Thick walls" },
        text: {
          es: "En las iglesias románicas, el techo de piedra empuja hacia los lados y los muros tienen que ser gruesos para aguantarlo. Las ventanas son pequeñas: cada hueco debilita la pared.",
          en: "In Romanesque churches, the stone vault pushes outwards and the walls have to be thick to hold it. Windows are small: every opening weakens the wall.",
        },
      },
      {
        title: { es: "El arco apuntado", en: "The pointed arch" },
        text: {
          es: "El arco en punta y las bóvedas de nervios llevan el peso hacia abajo, por unos pocos puntos, en vez de repartirlo por todo el muro.",
          en: "The pointed arch and the rib vault carry the weight downwards, through a few points, instead of spreading it along the whole wall.",
        },
      },
      {
        title: { es: "Los arbotantes", en: "Flying buttresses" },
        text: {
          es: "Por fuera, unos brazos de piedra, los arbotantes, recogen el empuje que queda. La pared ya no sostiene nada: puede convertirse en vidrio.",
          en: "Outside, stone arms called flying buttresses take the remaining thrust. The wall no longer holds anything up: it can turn into glass.",
        },
      },
    ] as { title: L; text: L }[],
  },

  /** Zoom anclado: Giotto devuelve peso y emoción humana a la pintura. */
  zoom: {
    title: {
      es: "Cuando los cuerpos recuperaron el <em>peso</em>.",
      en: "When bodies regained their <em>weight</em>.",
    },
    work: "giotto-adoracion",
    zoomFocus: "52% 48%",
    paragraphs: [
      {
        es: "Mientras el norte de Europa levantaba catedrales de vidrio, en la Italia de comienzos del siglo XIV Giotto di Bondone dio un vuelco a la pintura: devolvió volumen, sombra y gravedad a las figuras.",
        en: "While northern Europe raised cathedrals of glass, in early fourteenth-century Italy Giotto di Bondone overturned painting: he gave figures back volume, shadow and gravity.",
      },
      {
        es: "En su Adoración de los Magos (c. 1320), un rey se arrodilla y besa el pie del Niño mientras los camellos miran con curiosidad. Los personajes pisan el suelo de verdad: falta apenas un paso para el Renacimiento.",
        en: "In his Adoration of the Magi (c. 1320), a king kneels to kiss the Child’s foot while camels peer in curiosity. The figures stand on real ground: the Renaissance is only one step away.",
      },
    ] as L[],
  },

  /** II · El laboratorio: la vidriera y el sol. */
  lab: {
    title: { es: "Una pared hecha de <em>luz</em>.", en: "A wall made of <em>light</em>." },
    intro: {
      es: "El rosetón norte de Chartres, de hacia 1230, mide más de diez metros de diámetro. Mueve el sol a lo largo del día: la luz atraviesa el vidrio y deja manchas de color en el suelo de piedra, que avanzan con las horas.",
      en: "The north rose of Chartres, from around 1230, is more than ten metres across. Move the sun through the day: light passes through the glass and leaves patches of colour on the stone floor, moving with the hours.",
    },
    labTitle: { es: "La vidriera", en: "The stained glass" },
    label: { es: "Laboratorio: la luz del rosetón de Chartres proyectada en el suelo según la hora", en: "Lab: light from the Chartres rose cast on the floor according to the hour" },
    hint: { es: "Arrastra el control para mover el sol de la mañana a la tarde.", en: "Drag the slider to move the sun from morning to evening." },
    hourLabel: { es: "Hora del día", en: "Time of day" },
    hours: { es: ["Amanecer", "Mediodía", "Atardecer"], en: ["Dawn", "Noon", "Dusk"] },
    glass: {
      work: "vidriera-cabeza",
      text: {
        es: "De cerca, cada pieza es vidrio teñido en el horno, con metales: cobalto para el azul. Los rasgos se pintaban encima con un esmalte oscuro, y las piezas se unían con tiras de plomo.",
        en: "Up close, each piece is glass coloured in the furnace with metals: cobalt for blue. Faces were painted on top in a dark enamel, and the pieces were joined with strips of lead.",
      },
    },
  },

  /** III · La pintura: del oro al espacio. */
  painting: {
    title: { es: "Del oro al <em>espacio</em>.", en: "From gold to <em>space</em>." },
    paragraphs: [
      {
        es: "En Siena, Simone Martini pintaba vírgenes elegantes sobre oro, con líneas finas y colores de joya, como una vidriera en tabla.",
        en: "In Siena, Simone Martini painted elegant Virgins on gold, with fine lines and jewel-like colours, like stained glass on a panel.",
      },
      {
        es: "En Florencia, Giotto hizo algo nuevo: figuras con peso, que se apoyan en el suelo, que se miran y se emocionan, dentro de una cabaña y un paisaje. El oro sigue en el cielo, pero la escena ya es un lugar. Un siglo después, el Renacimiento partirá de aquí.",
        en: "In Florence, Giotto did something new: figures with weight, standing on the ground, looking at each other, moved, inside a hut and a landscape. The gold is still in the sky, but the scene is already a place. A century later, the Renaissance will start from here.",
      },
    ] as L[],
    works: ["simone-virgen", "giotto-adoracion"],
  },

  /** IV · Fin de la ruta: sigue con el Renacimiento. */
  next: {
    title: { es: "Fin de la segunda ruta, principio de la <em>primera</em>.", en: "End of the second route, start of the <em>first</em>." },
    text: {
      es: "Has ido de la cueva a la catedral. Lo que sigue en el tiempo es el Renacimiento, donde empieza la primera ruta del museo: cinco salas más, hasta la Bauhaus.",
      en: "You have gone from the cave to the cathedral. What comes next in time is the Renaissance, where the museum's first route begins: five more rooms, all the way to the Bauhaus.",
    },
    stopLabel: { es: "Sigue con la primera ruta", en: "Continue with the first route" },
  },

  /** V · El ticket. */
  ticket: {
    title: { es: "Has recorrido la sala del <em>Gótico</em>.", en: "You have walked through the <em>Gothic</em> room." },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala del Gótico", en: "Gothic room" },
    line: { es: "Los muros se abren y entra la luz.", en: "Walls open up and light comes in." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
