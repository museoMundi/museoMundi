import type { Locale } from "@/i18n/config";

/**
 * Cápsula de Mesopotamia: 4 o 5 minutos de lectura, en orden.
 * La idea: entre el Tigris y el Éufrates nacieron a la vez la escritura y una imagen que se puede repetir sin fin
 * (el sello cilíndrico). Obras del Met (dominio público). Las fechas y los materiales salen de sus fichas.
 */
type L = Record<Locale, string>;

export const mesopotamia = {
  readingMinutes: 5,
  hero: {
    work: "meso-orante",
    line: {
      es: "Aquí empezó la escritura. Y las imágenes aprendieron a repetirse.",
      en: "Writing began here. And images learned to repeat themselves.",
    },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · De dónde viene: la escritura nace para llevar cuentas. */
  before: {
    title: { es: "Primero fue una <em>cuenta</em>.", en: "First came an <em>account</em>." },
    work: "meso-tablilla",
    paragraphs: [
      {
        es: "Hacia el 3100 a. C., en las ciudades del sur de Mesopotamia, entre los ríos Tigris y Éufrates, en el actual Irak, había que repartir cebada, ganado y tierras. Para no olvidar quién debía qué, alguien empezó a marcar signos en tablillas de barro.",
        en: "Around 3100 BC, in the cities of southern Mesopotamia, between the Tigris and Euphrates rivers in today’s Iraq, barley, livestock and land had to be shared out. So nobody would forget who owed what, someone began marking signs on clay tablets.",
      },
      {
        es: "Esta tablilla, de hacia 3100–2900 a. C., anota un reparto de cebada. Las marcas redondas son números; los dibujos, palabras. Y sobre el barro alguien hizo rodar su sello: un hombre, perros de caza y jabalíes. Así se firmaba.",
        en: "This tablet, from around 3100–2900 BC, records a barley distribution. The round marks are numbers; the drawings are words. And someone rolled their seal across the clay: a man, hunting dogs and boars. That was how you signed.",
      },
      {
        es: "Con los siglos, esos dibujos se volvieron cuñas: el escriba hundía en el barro blando la punta de una caña cortada. Por eso la llamamos escritura <em>cuneiforme</em>, de <i>cuneus</i>, «cuña» en latín.",
        en: "Over the centuries those drawings turned into wedges: the scribe pressed the tip of a cut reed into the soft clay. That is why we call it <em>cuneiform</em> writing, from <i>cuneus</i>, Latin for “wedge”.",
      },
    ] as L[],
  },

  /** II · Los orantes: estatuas que rezan en lugar de su dueño. */
  faces: {
    title: { es: "Ojos abiertos para rezar <em>siempre</em>.", en: "Eyes wide open to pray <em>forever</em>." },
    paragraphs: [
      {
        es: "Los sumerios dejaban en los templos estatuillas como esta, con las manos juntas y los ojos muy abiertos. Rezaban en nombre de quien las había pagado, de día y de noche, aunque él se hubiera ido a casa.",
        en: "The Sumerians left statuettes like this one in their temples, hands clasped and eyes wide open. They prayed on behalf of whoever had paid for them, day and night, even after that person had gone home.",
      },
      {
        es: "Los ojos son de concha y piedra negra, pegados con betún. Siglos después, Gudea, gobernante de la ciudad de Lagash, se hizo retratar en diorita, una piedra durísima traída de lejos. Su estatua lleva el nombre escrito: «Gudea, el hombre que construyó el templo, que su vida sea larga».",
        en: "The eyes are shell and black stone, set in bitumen. Centuries later Gudea, ruler of the city of Lagash, had himself portrayed in diorite, a very hard stone brought from far away. His statue carries his name in writing: “Gudea, the man who built the temple, may his life be long.”",
      },
    ] as L[],
    works: ["meso-orante", "meso-gudea", "meso-cabeza"],
  },

  /** III · Zoom anclado: el palacio que se lee. */
  zoom: {
    title: { es: "Un palacio que se <em>lee</em>.", en: "A palace you can <em>read</em>." },
    work: "meso-relieve",
    zoomFocus: "52% 58%",
    paragraphs: [
      {
        es: "En el siglo IX a. C., el rey asirio Asurnasirpal II forró las paredes de su palacio de Nimrud con losas de alabastro talladas. Aquí aparece él, con el gorro real y una copa, frente a un servidor.",
        en: "In the 9th century BC, the Assyrian king Ashurnasirpal II lined the walls of his palace at Nimrud with carved alabaster slabs. Here he is, with the royal cap and a cup, facing an attendant.",
      },
      {
        es: "Fíjate en la banda que cruza las túnicas: es texto. La misma inscripción, con sus títulos y sus victorias, se repetía losa tras losa por todo el palacio. Imagen y escritura, juntas sobre la misma piedra.",
        en: "Look at the band running across the robes: it is text. The same inscription, listing his titles and victories, was repeated slab after slab throughout the palace. Image and writing, together on the same stone.",
      },
    ] as L[],
  },

  /** IV · Los guardianes de la puerta. */
  guardians: {
    title: { es: "Un guardián de cinco <em>patas</em>.", en: "A guardian with five <em>legs</em>." },
    work: "meso-lamassu",
    second: "meso-genio",
    paragraphs: [
      {
        es: "A las puertas del palacio de Nimrud esperaban los lamassu: cabeza humana, alas de ave y cuerpo de león o de toro. Medían más de tres metros y protegían la entrada de todo mal.",
        en: "At the gates of the palace at Nimrud stood the lamassu: a human head, a bird’s wings and the body of a lion or a bull. They were more than three metres tall and guarded the entrance against all evil.",
      },
      {
        es: "Cuéntale las patas: tiene cinco. Visto de frente, el guardián está quieto, con las dos patas delanteras juntas; visto de lado, camina con cuatro. El escultor pensó en las dos miradas a la vez.",
        en: "Count its legs: it has five. Seen from the front, the guardian stands still, both forelegs together; seen from the side, it strides on four. The sculptor thought of both views at once.",
      },
    ] as L[],
  },

  /** El laboratorio: el sello cilíndrico. */
  lab: {
    title: { es: "Una imagen que se <em>repite</em>.", en: "An image that <em>repeats</em>." },
    intro: {
      es: "Un sello cilíndrico es una piedra pequeña, del tamaño de un dedo, tallada al revés. Al hacerla rodar sobre el barro blando deja la escena en relieve; si sigues rodando, la escena vuelve a empezar, sin fin. Este es de lapislázuli, una piedra azul que llegaba desde las montañas del actual Afganistán.",
      en: "A cylinder seal is a small stone, the size of a finger, carved in reverse. Rolled across soft clay, it leaves the scene in relief; keep rolling and the scene starts again, endlessly. This one is lapis lazuli, a blue stone that came from the mountains of today’s Afghanistan.",
    },
    labTitle: { es: "El sello", en: "The seal" },
    label: { es: "Laboratorio: hacer rodar un sello cilíndrico sumerio sobre arcilla", en: "Lab: rolling a Sumerian cylinder seal across clay" },
    hint: {
      es: "Arrastra el sello sobre la arcilla, o usa las flechas del teclado. Cada vuelta del sello repite la escena.",
      en: "Drag the seal across the clay, or use the arrow keys. Every turn of the seal repeats the scene.",
    },
    seal: { es: "Sello cilíndrico", en: "Cylinder seal" },
    turn: { es: "Vuelta {n}", en: "Turn {n}" },
    reset: { es: "Alisar la arcilla", en: "Smooth the clay" },
    progress: { es: "Escena impresa", en: "Scene printed" },
  },

  /** Lo que viene. */
  next: {
    title: { es: "Mientras tanto, junto al <em>Nilo</em>.", en: "Meanwhile, on the <em>Nile</em>." },
    text: {
      es: "Casi al mismo tiempo, Egipto inventó su propia escritura y unas reglas para dibujar el cuerpo que durarían tres mil años. Las dos civilizaciones comerciaban, se copiaban y se vigilaban.",
      en: "At almost the same time, Egypt invented its own writing and rules for drawing the body that would last three thousand years. The two civilisations traded, borrowed from each other and kept an eye on each other.",
    },
    stopLabel: { es: "Próxima sala, en preparación", en: "Next room, in preparation" },
    stopOpen: { es: "Siguiente sala", en: "Next room" },
  },

  /** El ticket. */
  ticket: {
    title: { es: "Has recorrido la sala de <em>Mesopotamia</em>.", en: "You have walked through the <em>Mesopotamia</em> room." },
    text: {
      es: "El museo te sella la entrada, como un escriba sobre el barro. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket, like a scribe on clay. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala de Mesopotamia", en: "Mesopotamia room" },
    line: { es: "Escrito en barro, para siempre.", en: "Written in clay, forever." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
