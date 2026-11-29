import type { Locale } from "@/i18n/config";

/**
 * Cápsula del Barroco: 3 a 5 minutos de lectura, en orden.
 * Cada cápsula es un archivo como este: textos en ES/EN y las obras por su slug (content/works.source.json).
 * Los términos técnicos van en <em> la primera vez, explicados en la misma frase.
 */

type L = Record<Locale, string>;

export const barroco = {
  readingMinutes: 4,
  hero: {
    work: "la-tour-magdalena",
    line: { es: "La luz nace de la oscuridad, y emociona.", en: "Light is born from darkness, and it moves you." },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · De dónde viene: el Barroco le responde al Renacimiento. */
  before: {
    title: { es: "Después del equilibrio, el <em>drama</em>.", en: "After balance, <em>drama</em>." },
    work: "carnevale-nacimiento",
    paragraphs: [
      {
        es: "Hacia 1500, el Renacimiento había conseguido algo enorme: cuadros ordenados, iluminados por igual, donde cada figura ocupa su sitio en una perspectiva perfecta. Todo se ve. Todo está en calma.",
        en: "By 1500 the Renaissance had achieved something huge: orderly paintings, evenly lit, where every figure holds its place in perfect perspective. Everything is visible. Everything is calm.",
      },
      {
        es: "Un siglo después, en Roma, los pintores quieren otra cosa. La Iglesia católica busca imágenes que conmuevan a quien reza, y el público quiere sentir, no solo admirar. La respuesta será apagar casi todas las luces.",
        en: "A century later, in Rome, painters want something else. The Catholic Church is looking for images that move the people who pray, and viewers want to feel, not just admire. The answer will be to switch off almost every light.",
      },
    ] as L[],
  },

  /** II · Caravaggio y el tenebrismo (momento: el zoom hacia el detalle). */
  caravaggio: {
    title: { es: "Una sola luz decide qué <em>existe</em>.", en: "A single light decides what <em>exists</em>." },
    work: "caravaggio-musicos",
    zoomFocus: "35% 18%",
    paragraphs: [
      {
        es: "Caravaggio pintó Los músicos en 1597 para un cardenal de Roma. Mira de dónde viene la luz: de un solo lado, como si alguien hubiera abierto una ventana en un cuarto a oscuras. Lo que toca, brilla. Lo demás desaparece.",
        en: "Caravaggio painted The Musicians in 1597 for a cardinal in Rome. Look at where the light comes from: one side only, as if someone had opened a window in a dark room. What it touches glows. Everything else disappears.",
      },
      {
        es: "A ese contraste extremo, figuras que salen de un fondo casi negro, se le llama <em>tenebrismo</em>. No es un truco: obliga a tu mirada a ir exactamente adonde el pintor quiere.",
        en: "That extreme contrast, figures emerging from an almost black background, is called <em>tenebrism</em>. It is not a trick: it forces your eye to go exactly where the painter wants.",
      },
    ] as L[],
  },

  /** III · El laboratorio de la vela. */
  lab: {
    title: { es: "Ahora la luz la <em>mueves</em> tú.", en: "Now <em>you</em> move the light." },
    intro: {
      es: "Mueve la vela sobre el bodegón que Willem Claesz Heda pintó en 1635. La plata brilla solo donde llega la llama, el vidrio se enciende y las ostras se hunden en la sombra. Si bajas el alcance, el cuadro entero se vuelve tenebrista.",
      en: "Move the candle over the still life Willem Claesz Heda painted in 1635. The silver shines only where the flame reaches, the glass lights up and the oysters sink into shadow. Lower the reach and the whole painting turns tenebrist.",
    },
    labTitle: { es: "La vela", en: "The candle" },
    hint: {
      es: "Puntero, dedo o flechas del teclado: la llama te sigue.",
      en: "Pointer, finger or arrow keys: the flame follows you.",
    },
    label: {
      es: "Laboratorio: mueve la vela con el puntero o con las flechas del teclado",
      en: "Lab: move the candle with your pointer or the arrow keys",
    },
    reach: { es: "Alcance de la luz", en: "Reach of the light" },
  },

  /** IV · La Tour: la llama dentro del cuadro. */
  laTour: {
    title: { es: "Cuando la vela entra en el <em>cuadro</em>.", en: "When the candle steps into the <em>painting</em>." },
    work: "la-tour-magdalena",
    paragraphs: [
      {
        es: "Georges de La Tour fue más lejos: puso la fuente de luz dentro de la escena. En La Magdalena penitente, hacia 1640, una sola vela ilumina un rostro, unas manos, una calavera y su reflejo en un espejo.",
        en: "Georges de La Tour went further: he put the light source inside the scene. In The Penitent Magdalen, around 1640, a single candle lights a face, two hands, a skull and its reflection in a mirror.",
      },
      {
        es: "Es una pintura sobre el silencio y sobre el tiempo. La llama se consume mientras ella piensa. Nada se mueve, y aun así es imposible dejar de mirarla.",
        en: "It is a painting about silence and time. The flame burns down while she thinks. Nothing moves, and still it is impossible to look away.",
      },
    ] as L[],
  },

  /** V · Rembrandt (momento: la luz recorre el cuadro por pasos). */
  rembrandt: {
    title: { es: "Rembrandt usa la luz para <em>contar</em>.", en: "Rembrandt uses light to <em>tell</em> a story." },
    work: "rembrandt-aristoteles",
    intro: {
      es: "Aristóteles con un busto de Homero, 1653. Rembrandt decide en qué orden lees el cuadro.",
      en: "Aristotle with a Bust of Homer, 1653. Rembrandt decides the order in which you read the painting.",
    },
    /** Solo donde la luz se mueve con el scroll (pantalla ancha, sin movimiento reducido). */
    scrollHint: {
      es: "Baja despacio: la luz te lleva por él.",
      en: "Scroll slowly: the light walks you through it.",
    },
    steps: [
      {
        at: "55% 34%",
        title: { es: "Primero, un rostro que piensa.", en: "First, a face that thinks." },
        text: {
          es: "El filósofo no mira a nadie. La luz más suave del cuadro está en su frente: lo importante pasa por dentro.",
          en: "The philosopher looks at no one. The softest light in the painting is on his forehead: what matters is happening inside.",
        },
      },
      {
        at: "21% 47%",
        title: { es: "Luego, una mano sobre Homero.", en: "Then, a hand on Homer." },
        text: {
          es: "Apoya la mano en el busto del poeta, como quien toca a un maestro. La luz une a los dos hombres a través de los siglos.",
          en: "He rests his hand on the poet’s bust, like someone touching a teacher. The light links the two men across the centuries.",
        },
      },
      {
        at: "64% 72%",
        title: { es: "Al final, el oro.", en: "Finally, the gold." },
        text: {
          es: "La cadena brilla, pero su mano la sostiene sin mirarla. ¿Qué vale más, la fama o el pensamiento? Rembrandt deja la pregunta en la sombra.",
          en: "The chain shines, yet his hand holds it without a glance. What is worth more, fame or thought? Rembrandt leaves the question in shadow.",
        },
      },
    ] as { at: string; title: L; text: L }[],
  },

  /** VI · Otras maneras de usar la luz: Velázquez y Vermeer. */
  others: {
    title: { es: "La misma época, otras <em>luces</em>.", en: "The same age, other <em>lights</em>." },
    items: [
      {
        work: "velazquez-pareja",
        text: {
          es: "En Roma, en 1650, Velázquez pintó a Juan de Pareja, su ayudante, a quien había tenido esclavizado. Ese mismo año firmó el documento que le daba la libertad. Aquí la luz no dramatiza: le da a un hombre toda la dignidad de un retrato.",
          en: "In Rome, in 1650, Velázquez painted Juan de Pareja, his assistant, whom he had held in slavery. That same year he signed the document granting him his freedom. Here the light does not dramatise: it gives a man the full dignity of a portrait.",
        },
      },
      {
        work: "vermeer-jarra",
        text: {
          es: "En Delft, hacia 1662, Vermeer hace lo contrario que Caravaggio: una luz de ventana, fría y tranquila, que lo toca todo con calma. Barroco también es esto: el drama de un momento cualquiera.",
          en: "In Delft, around 1662, Vermeer does the opposite of Caravaggio: a cool, quiet window light that touches everything calmly. This is Baroque too: the drama of an ordinary moment.",
        },
      },
    ] as { work: string; text: L }[],
  },

  /** VII · Lo que viene: el hilo continúa. */
  next: {
    title: { es: "Lo que viene <em>después</em>.", en: "What comes <em>next</em>." },
    text: {
      es: "El Barroco se volverá ligero y juguetón en el Rococó, y luego llegará la reacción: el orden severo del Neoclasicismo. Dos siglos más tarde, los impresionistas saldrán del taller a buscar una luz que ya no viene de una vela, sino del cielo.",
      en: "The Baroque will turn light and playful in the Rococo, and then comes the reaction: the severe order of Neoclassicism. Two centuries later, the Impressionists will leave the studio in search of a light that no longer comes from a candle, but from the sky.",
    },
    stopLabel: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** VIII · El ticket. */
  ticket: {
    title: { es: "Has recorrido la sala del <em>Barroco</em>.", en: "You have walked through the <em>Baroque</em> room." },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala del Barroco", en: "Baroque room" },
    line: { es: "La luz nace de la oscuridad.", en: "Light is born from darkness." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
