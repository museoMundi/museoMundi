import type { Locale } from "@/i18n/config";

/** Cápsula de la Grecia clásica: 3 a 5 minutos de lectura, en orden. Tercera sala de la segunda ruta. */

type L = Record<Locale, string>;

export const grecia = {
  readingMinutes: 5,
  hero: {
    work: "diadumeno",
    line: { es: "El cuerpo humano como medida de todo.", en: "The human body as the measure of all things." },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
    light: { es: "Mueve la luz sobre el mármol.", en: "Move the light across the marble." },
  },

  /** I · El kurós: aprendido de Egipto. */
  kouros: {
    title: { es: "Primero, de pie y <em>quieto</em>.", en: "First, upright and <em>still</em>." },
    work: "kouros",
    paragraphs: [
      {
        es: "Hacia 590 a. C., un escultor de Atenas talló este kurós, un joven de mármol de tamaño natural. Es una de las primeras grandes estatuas de mármol del Ática, y se nota de dónde viene la idea: de Egipto.",
        en: "Around 590 BC, a sculptor in Athens carved this kouros, a life-size marble youth. It is one of the earliest large marble statues from Attica, and you can tell where the idea came from: Egypt.",
      },
      {
        es: "El pie izquierdo adelantado, los brazos pegados al cuerpo, los puños cerrados, la mirada al frente: la misma postura que las estatuas egipcias. Pero este joven está desnudo y separado del bloque de piedra. Ya es otra cosa.",
        en: "Left foot forward, arms against the body, fists closed, eyes straight ahead: the same pose as Egyptian statues. But this youth is naked and free of the stone block. It is already something else.",
      },
    ] as L[],
  },

  /** Zoom anclado: el paso al helenismo en Eros dormido. */
  zoom: {
    title: {
      es: "Del ideal sereno a la carne <em>viva</em>.",
      en: "From calm ideal to living <em>flesh</em>.",
    },
    work: "eros-dormido",
    zoomFocus: "52% 52%",
    paragraphs: [
      {
        es: "Durante el periodo clásico, los escultores griegos buscaron proporciones perfectas y rostros imperturbables. Pero en el siglo III a. C., con el <em>helenismo</em>, la escultura se atrevió a mostrar el peso real del cuerpo y el instante fugaz.",
        en: "During the Classical period, Greek sculptors sought ideal proportions and unruffled faces. Yet by the third century BC, in the <em>Hellenistic</em> age, sculpture dared to show real bodily weight and fleeting moments.",
      },
      {
        es: "En este bronce de Eros dormido —fundido en hueco y conservado por milagro—, un niño alado se abandona sobre una roca: la cabeza cae hacia un lado, los dedos se relajan y el metal parece respirar.",
        en: "In this bronze Sleeping Eros — hollow-cast and miraculously preserved — a winged child surrenders to sleep on a rock: his head tilts aside, his fingers loosen and the metal seems to breathe.",
      },
    ] as L[],
  },

  /** II · El laboratorio: el contrapposto. */
  lab: {
    title: { es: "Pasa el peso a una <em>pierna</em>.", en: "Shift the weight onto one <em>leg</em>." },
    intro: {
      es: "Un siglo y medio después, el cuerpo se relaja. Policleto, escultor de Argos, escribió un tratado de proporciones, el Canon, y esculpió jóvenes apoyados en una sola pierna. Mueve el control: cuando la cadera sube de un lado, los hombros bajan de ese mismo lado. A ese equilibrio se le llama contrapposto.",
      en: "A century and a half later, the body relaxes. Polykleitos, a sculptor from Argos, wrote a treatise on proportions, the Canon, and carved youths resting on a single leg. Move the slider: when the hip rises on one side, the shoulders drop on that same side. That balance is called contrapposto.",
    },
    labTitle: { es: "Contrapposto", en: "Contrapposto" },
    label: { es: "Laboratorio: una figura que pasa de la postura del kurós al contrapposto", en: "Lab: a figure moving from the kouros pose to contrapposto" },
    slider: { es: "Peso en una pierna", en: "Weight on one leg" },
    ends: { es: ["Kurós, c. 590 a. C.", "Policleto, c. 430 a. C."], en: ["Kouros, c. 590 BC", "Polykleitos, c. 430 BC"] },
    notes: {
      shoulders: { es: "hombros", en: "shoulders" },
      hips: { es: "caderas", en: "hips" },
      axis: { es: "eje del peso", en: "weight axis" },
    },
    hint: {
      es: "Con el kurós, hombros y caderas son paralelos. Con el contrapposto se inclinan en sentidos opuestos, y la figura parece a punto de moverse.",
      en: "With the kouros, shoulders and hips are parallel. With contrapposto they tilt in opposite directions, and the figure seems about to move.",
    },
  },

  /** III · Las vasijas: de figuras negras a figuras rojas. */
  vases: {
    title: { es: "La pintura que sobrevivió en las <em>vasijas</em>.", en: "The painting that survived on <em>pots</em>." },
    intro: {
      es: "De la pintura griega sobre muros casi no queda nada. Lo que sí queda son miles de vasijas de cerámica pintadas, que se usaban para guardar aceite, servir vino o adornar tumbas.",
      en: "Almost nothing survives of Greek wall painting. What does survive is thousands of painted ceramic pots, used to store oil, serve wine or furnish tombs.",
    },
    steps: [
      {
        work: "exekias-anfora",
        title: { es: "Figuras negras", en: "Black figure" },
        text: {
          es: "Las figuras se pintaban con un barniz que se volvía negro en el horno, y los detalles se rayaban con una punta. Exequias, en Atenas hacia 540 a. C., fue el gran maestro de esta técnica.",
          en: "Figures were painted in a slip that turned black in the kiln, and details were scratched in with a point. Exekias, in Athens around 540 BC, was the great master of the technique.",
        },
      },
      {
        work: "berlin-hidria",
        title: { es: "Figuras rojas", en: "Red figure" },
        text: {
          es: "Hacia 530 a. C., en Atenas, alguien invirtió el procedimiento: se pintaba de negro el fondo y las figuras quedaban del color del barro. Los detalles ya no se rayaban: se dibujaban con pincel, y los cuerpos ganaron curvas y movimiento.",
          en: "Around 530 BC, in Athens, someone reversed the process: the background was painted black and the figures kept the colour of the clay. Details were no longer scratched but drawn with a brush, and bodies gained curves and movement.",
        },
      },
    ] as { work: string; title: L; text: L }[],
  },

  /** IV · Lo helenístico: emoción. */
  hellenistic: {
    title: { es: "Y al final, la <em>emoción</em>.", en: "And in the end, <em>emotion</em>." },
    paragraphs: [
      {
        es: "Después de Alejandro Magno, muerto en 323 a. C., el arte griego se extendió por el Mediterráneo y Oriente, y cambió de tono. Ya no busca solo la belleza ideal: muestra el dolor, el cansancio, la vejez, el sueño.",
        en: "After Alexander the Great died in 323 BC, Greek art spread across the Mediterranean and the East, and changed its tone. It no longer seeks ideal beauty alone: it shows pain, fatigue, old age, sleep.",
      },
      {
        es: "Este Eros de bronce duerme como un niño cualquiera, con las alas caídas y un brazo colgando. Es uno de los pocos bronces griegos de tamaño natural que han llegado hasta hoy: casi todos se fundieron para reutilizar el metal.",
        en: "This bronze Eros sleeps like any child, wings drooping and one arm hanging. It is one of the few life-size Greek bronzes to survive: almost all were melted down to reuse the metal.",
      },
      {
        es: "Y un detalle que cambia cómo miramos todo lo anterior: las estatuas de mármol estaban pintadas, con ojos, labios y ropas de colores vivos. El blanco que vemos hoy es lo que dejó el tiempo.",
        en: "And one detail changes how we see everything before it: marble statues were painted, with eyes, lips and clothing in bright colours. The white we see today is what time left behind.",
      },
    ] as L[],
    works: ["eros-dormido", "amazona-herida"],
  },

  /** V · Lo que viene. */
  next: {
    title: { es: "Lo que viene <em>después</em>.", en: "What comes <em>next</em>." },
    text: {
      es: "Roma conquistó Grecia y se enamoró de su arte: copió sus estatuas en mármol (gracias a esas copias conocemos a Policleto) y llenó de pinturas las paredes de sus casas.",
      en: "Rome conquered Greece and fell in love with its art: it copied its statues in marble (thanks to those copies we know Polykleitos) and filled the walls of its houses with paintings.",
    },
    stopLabel: { es: "Próxima parada, en preparación", en: "Next stop, in preparation" },
    stopOpen: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** VI · El ticket. */
  ticket: {
    title: { es: "Has recorrido la sala de la <em>Grecia clásica</em>.", en: "You have walked through the <em>Classical Greece</em> room." },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala de la Grecia clásica", en: "Classical Greece room" },
    line: { es: "El cuerpo humano como medida de todo.", en: "The human body as the measure of all things." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
