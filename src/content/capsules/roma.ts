import type { Locale } from "@/i18n/config";

/** Cápsula de Roma: 3 a 5 minutos de lectura, en orden. Cuarta sala de la segunda ruta. */

type L = Record<Locale, string>;

export const roma = {
  readingMinutes: 5,
  hero: {
    work: "boscoreale-cubiculo",
    line: { es: "Paredes que se abren a paisajes que no existen.", en: "Walls that open onto landscapes that do not exist." },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · Una habitación pintada: el zoom hacia la pared del fondo. */
  room: {
    title: { es: "Una ventana de verdad y otras <em>pintadas</em>.", en: "One real window and others <em>painted</em>." },
    zoomFocus: "70% 48%",
    paragraphs: [
      {
        es: "Este dormitorio estaba en una villa de Boscoreale, cerca de Pompeya, hacia 50–40 a. C. La erupción del Vesubio del año 79 lo enterró bajo la ceniza, y así se conservó hasta que se excavó en 1900.",
        en: "This bedroom was in a villa at Boscoreale, near Pompeii, around 50–40 BC. The eruption of Vesuvius in AD 79 buried it under ash, and that is how it survived until it was excavated in 1900.",
      },
      {
        es: "En la pared del fondo hay una ventana real. A su lado, el pintor abrió otras falsas: columnas, balcones, una gruta con un jardín. Es un trampantojo, un engaño para el ojo: la habitación parece mucho más grande de lo que es.",
        en: "On the back wall there is a real window. Next to it, the painter opened false ones: columns, balconies, a grotto with a garden. It is a trompe-l'oeil, a trick for the eye: the room looks much bigger than it is.",
      },
    ] as L[],
  },

  /** II · Retratos de verdad. */
  portraits: {
    title: { es: "Parecerse a uno <em>mismo</em>.", en: "Looking like <em>yourself</em>." },
    paragraphs: [
      {
        es: "Roma copió las estatuas griegas, pero en los retratos quiso otra cosa: el parecido. Las familias nobles guardaban máscaras de cera de sus antepasados, y los escultores no escondían las arrugas, las mejillas hundidas ni las orejas grandes. Era una forma de mostrar experiencia y autoridad.",
        en: "Rome copied Greek statues, but in portraits it wanted something else: likeness. Noble families kept wax masks of their ancestors, and sculptors did not hide wrinkles, sunken cheeks or big ears. It was a way of showing experience and authority.",
      },
      {
        es: "Dos siglos después, el emperador Caracalla se hizo retratar con el ceño fruncido y la cabeza girada: un gobernante duro, siempre alerta. El retrato también era propaganda.",
        en: "Two centuries later, the emperor Caracalla had himself portrayed with a frown and his head turned: a tough ruler, always on guard. A portrait was also propaganda.",
      },
    ] as L[],
    light: { es: "Mueve la luz sobre los rostros.", en: "Move the light across the faces." },
    works: ["retrato-romano", "caracalla"],
  },

  /** III · El laboratorio del mosaico. */
  lab: {
    title: { es: "Una imagen hecha de <em>piedras</em>.", en: "A picture made of <em>stones</em>." },
    intro: {
      es: "Los romanos cubrían suelos enteros con mosaicos: miles de teselas, pequeños cubos de piedra, vidrio o cerámica, encajados en mortero. Elige el tamaño de las teselas y mira cómo un retrato pintado se convierte en mosaico. Cuanto más pequeñas, más trabajo y más caro.",
      en: "The Romans covered whole floors with mosaics: thousands of tesserae, small cubes of stone, glass or ceramic, set in mortar. Choose the size of the tesserae and watch a painted portrait turn into a mosaic. The smaller they are, the more work and the more expensive.",
    },
    labTitle: { es: "El mosaico", en: "The mosaic" },
    label: { es: "Laboratorio: un retrato convertido en mosaico de teselas", en: "Lab: a portrait turned into a mosaic of tesserae" },
    hint: { es: "Cambia el tamaño de la tesela. Mantén pulsado sobre la imagen para ver el original.", en: "Change the tessera size. Press and hold on the image to see the original." },
    sizeLabel: { es: "Tamaño de la tesela", en: "Tessera size" },
    count: { es: "teselas", en: "tesserae" },
    reference: {
      work: "mosaico-romano",
      text: {
        es: "Un suelo de verdad, del siglo II: una cabeza coronada de hojas en el centro y, alrededor, un dibujo geométrico que se repite.",
        en: "A real floor from the 2nd century: a head crowned with leaves in the centre and, around it, a repeating geometric pattern.",
      },
    },
  },

  /** IV · Los retratos de El Fayum. */
  fayum: {
    title: { es: "Las caras que nos <em>miran</em>.", en: "The faces that <em>look back</em>." },
    paragraphs: [
      {
        es: "Egipto fue provincia romana desde el año 30 a. C. Allí se mezclaron las dos costumbres: el cuerpo se seguía momificando, pero sobre la cara se colocaba un retrato pintado al estilo romano.",
        en: "Egypt was a Roman province from 30 BC. There the two customs blended: the body was still mummified, but over the face went a portrait painted in the Roman manner.",
      },
      {
        es: "Se pintaban con encáustica, pigmentos mezclados con cera caliente, sobre tablas de madera. Se conservan cerca de mil, la mayoría hallados en la región de El Fayum. Son personas reales de hace unos 1900 años, y parecen a punto de hablar.",
        en: "They were painted in encaustic, pigments mixed with hot wax, on wooden panels. About a thousand survive, most of them found in the Fayum region. They are real people from about 1,900 years ago, and they look about to speak.",
      },
    ] as L[],
    works: ["fayum-eutiques", "fayum-mujer", "fayum-hombre"],
  },

  /** V · Lo que viene. */
  next: {
    title: { es: "Lo que viene <em>después</em>.", en: "What comes <em>next</em>." },
    text: {
      es: "Cuando el Imperio se hizo cristiano, el arte cambió de objetivo: ya no buscó el parecido, sino lo sagrado. Siglos después, las catedrales abrirán sus muros a la luz de las vidrieras.",
      en: "When the Empire became Christian, art changed its purpose: it no longer sought likeness, but the sacred. Centuries later, cathedrals will open their walls to the light of stained glass.",
    },
    stopLabel: { es: "Próxima parada, en preparación", en: "Next stop, in preparation" },
    stopOpen: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** VI · El ticket. */
  ticket: {
    title: { es: "Has recorrido la sala de <em>Roma</em>.", en: "You have walked through the <em>Rome</em> room." },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala de Roma", en: "Rome room" },
    line: { es: "Paredes que se abren a paisajes que no existen.", en: "Walls that open onto landscapes that do not exist." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
