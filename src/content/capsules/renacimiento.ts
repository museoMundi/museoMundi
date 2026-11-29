import type { Locale } from "@/i18n/config";

/** Cápsula del Renacimiento: 3 a 5 minutos de lectura, en orden. Mismo formato que las demás salas. */

type L = Record<Locale, string>;

export const renacimiento = {
  readingMinutes: 4,
  hero: {
    work: "carnevale-nacimiento",
    line: { es: "La perspectiva convierte el muro en una ventana.", en: "Perspective turns the wall into a window." },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · De dónde viene: el fondo de oro. */
  before: {
    title: { es: "Antes, el fondo era de <em>oro</em>.", en: "Before, the background was <em>gold</em>." },
    work: "duccio-madonna",
    paragraphs: [
      {
        es: "En la Edad Media, una imagen sagrada no buscaba parecerse al mundo: buscaba mostrar lo eterno. El fondo era una lámina de oro, sin cielo ni distancia, y las figuras más importantes se pintaban más grandes.",
        en: "In the Middle Ages, a sacred image did not try to look like the world: it tried to show the eternal. The background was a sheet of gold, with no sky and no distance, and the most important figures were painted larger.",
      },
      {
        es: "Pero mira abajo en esta Virgen de Duccio, de hacia 1300: un pequeño parapeto donde se apoya el marco. Es uno de los primeros intentos de que la pintura tenga un delante y un detrás.",
        en: "But look at the bottom of this Virgin by Duccio, from around 1300: a small parapet where the frame rests. It is one of the first attempts to give a painting a front and a back.",
      },
    ] as L[],
  },

  /** II · La ventana: la Ciudad ideal y sus líneas, paso a paso con el scroll. */
  window: {
    title: { es: "Un muro que se abre como una <em>ventana</em>.", en: "A wall that opens like a <em>window</em>." },
    work: "ciudad-ideal",
    /** Punto de fuga de la obra (fracciones del ancho y del alto): la puerta del templo. */
    vp: [0.502, 0.777] as [number, number],
    intro: {
      es: "Hacia 1420, el arquitecto Filippo Brunelleschi demostró en Florencia que el espacio se podía construir con geometría. En 1435, Leon Battista Alberti lo escribió en un tratado: un cuadro es una ventana abierta por la que miramos el mundo.",
      en: "Around 1420, the architect Filippo Brunelleschi showed in Florence that space could be built with geometry. In 1435, Leon Battista Alberti wrote it down in a treatise: a painting is an open window through which we look at the world.",
    },
    steps: [
      {
        title: { es: "La altura de tus ojos", en: "The height of your eyes" },
        text: {
          es: "Primero, una línea horizontal: el horizonte. Está a la altura de los ojos de quien mira, aunque en la plaza no haya nadie.",
          en: "First, a horizontal line: the horizon. It sits at the height of the viewer’s eyes, even though the square is empty.",
        },
      },
      {
        title: { es: "Las líneas que se alejan", en: "The lines that recede" },
        text: {
          es: "Las cornisas, las bases de los edificios y las juntas del suelo van hacia el fondo. En la realidad son paralelas; en el cuadro se acercan.",
          en: "Cornices, building bases and paving joints run into the distance. In reality they are parallel; in the painting they draw together.",
        },
      },
      {
        title: { es: "Un solo punto", en: "A single point" },
        text: {
          es: "Todas se encuentran en un punto del horizonte: el punto de fuga. Aquí, justo en la puerta del templo. La ciudad entera está ordenada desde tu mirada.",
          en: "They all meet at one point on the horizon: the vanishing point. Here, right at the temple door. The whole city is arranged from your point of view.",
        },
      },
    ] as { title: L; text: L }[],
    note: {
      es: "Nadie sabe quién la pintó, hacia 1480, en la corte de Urbino. Es una ciudad sin gente: un cuadro sobre el orden y la proporción.",
      en: "No one knows who painted it, around 1480, at the court of Urbino. It is a city without people: a painting about order and proportion.",
    },
  },

  /** III · El laboratorio: construye una habitación en perspectiva. */
  lab: {
    title: { es: "Construye tu propia <em>habitación</em>.", en: "Build your own <em>room</em>." },
    intro: {
      es: "Así enseñaba Alberti a pintar un suelo: una cuadrícula cuyas líneas van al punto de fuga. Arrastra el punto y verás cómo la misma habitación se ve desde otro lugar: más arriba, como desde una escalera; más abajo, como un niño.",
      en: "This is how Alberti taught painters to draw a floor: a grid whose lines run to the vanishing point. Drag the point and you will see the same room from somewhere else: higher, as if from a ladder; lower, like a child.",
    },
    labTitle: { es: "Líneas de fuga", en: "Vanishing lines" },
    label: {
      es: "Laboratorio: una habitación dibujada en perspectiva, con su punto de fuga",
      en: "Lab: a room drawn in perspective, with its vanishing point",
    },
    hint: {
      es: "Arrastra el punto de fuga, o muévelo con las flechas del teclado.",
      en: "Drag the vanishing point, or move it with the arrow keys.",
    },
    depthLabel: { es: "Profundidad", en: "Depth" },
    linesLabel: { es: "Ver las líneas", en: "Show the lines" },
    point: { es: "Punto de fuga", en: "Vanishing point" },
    horizon: { es: "Horizonte", en: "Horizon" },
  },

  /** IV · Una escena sagrada en una ciudad de verdad. */
  carnevale: {
    title: { es: "Lo sagrado, en una calle de <em>Urbino</em>.", en: "The sacred, on a street in <em>Urbino</em>." },
    paragraphs: [
      {
        es: "En El nacimiento de la Virgen (1467), Fra Carnevale pone el nacimiento al fondo, casi escondido, dentro de un palacio a la moda. Delante, damas vestidas como en la Urbino de su tiempo se saludan en la escalinata.",
        en: "In The Birth of the Virgin (1467), Fra Carnevale places the birth in the background, almost hidden, inside a fashionable palace. In front, ladies dressed as in the Urbino of his day greet each other on the steps.",
      },
      {
        es: "Columnas, arcos y relieves copiados de la Antigüedad romana: renacer era eso, volver a mirar a Grecia y Roma. Y en el centro ya no está solo Dios: está el ser humano, a su propia medida.",
        en: "Columns, arches and reliefs copied from Roman antiquity: being reborn meant exactly that, looking again at Greece and Rome. And at the centre there is no longer only God: there is the human being, at its own scale.",
      },
    ] as L[],
  },

  /** V · Bruegel: la perspectiva del aire. */
  bruegel: {
    title: { es: "Lo lejano se vuelve <em>azul</em>.", en: "Distance turns <em>blue</em>." },
    work: "bruegel-segadores",
    zoomFocus: "16% 34%",
    paragraphs: [
      {
        es: "El Renacimiento viajó al norte de Europa. En Los segadores (1565), Pieter Bruegel el Viejo pinta una tarde de cosecha en Flandes: campesinos que almuerzan a la sombra, trigo dorado, un pueblo, un puerto.",
        en: "The Renaissance travelled to northern Europe. In The Harvesters (1565), Pieter Bruegel the Elder paints a harvest afternoon in Flanders: peasants eating in the shade, golden wheat, a village, a harbour.",
      },
      {
        es: "Acércate al fondo: los colores se aclaran y se vuelven azules. Leonardo da Vinci lo había escrito: el aire entre tú y las cosas lejanas las pinta de azul. Es otra perspectiva, hecha de color en vez de líneas.",
        en: "Get close to the background: the colours grow paler and bluer. Leonardo da Vinci had written it down: the air between you and distant things paints them blue. It is another kind of perspective, made of colour instead of lines.",
      },
    ] as L[],
  },

  /** VI · Lo que viene. */
  next: {
    title: { es: "Lo que viene <em>después</em>.", en: "What comes <em>next</em>." },
    text: {
      es: "El Renacimiento ordenó el mundo con calma y equilibrio. Un siglo después, los pintores querrán lo contrario: movimiento, drama, una luz que sale de la oscuridad y emociona.",
      en: "The Renaissance ordered the world with calm and balance. A century later, painters will want the opposite: movement, drama, a light that comes out of the darkness and moves you.",
    },
    stopLabel: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** VII · El ticket. */
  ticket: {
    title: { es: "Has recorrido la sala del <em>Renacimiento</em>.", en: "You have walked through the <em>Renaissance</em> room." },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala del Renacimiento", en: "Renaissance room" },
    line: { es: "La perspectiva convierte el muro en una ventana.", en: "Perspective turns the wall into a window." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
