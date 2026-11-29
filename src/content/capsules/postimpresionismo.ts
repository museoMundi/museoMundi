import type { Locale } from "@/i18n/config";

/** Cápsula del Post-Impresionismo: 3 a 5 minutos de lectura, en orden. Mismo formato que la del Barroco. */

type L = Record<Locale, string>;

export const postimpresionismo = {
  readingMinutes: 4,
  hero: {
    work: "van-gogh-trigal",
    line: { es: "El color ya no copia: expresa.", en: "Colour no longer copies: it expresses." },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · De dónde viene: el Impresionismo pintaba un instante. */
  before: {
    title: { es: "Después del instante, el <em>método</em>.", en: "After the moment, the <em>method</em>." },
    work: "monet-almiares",
    paragraphs: [
      {
        es: "Los impresionistas salieron del taller a pintar la luz de un momento: un almiar al final del verano, la niebla de una estación de tren. Pinceladas rápidas, colores claros, casi ningún contorno.",
        en: "The Impressionists left the studio to paint the light of a moment: a haystack at the end of summer, the mist in a train station. Quick strokes, light colours, almost no outlines.",
      },
      {
        es: "Hacia 1886, algunos pintores que habían aprendido de ellos sintieron que faltaba algo. Unos querían orden y método; otros, emoción. No formaron un grupo: el nombre que los reúne se lo puso un crítico inglés, Roger Fry, en 1910.",
        en: "Around 1886, some painters who had learned from them felt something was missing. Some wanted order and method; others, emotion. They never formed a group: the name that unites them was coined by an English critic, Roger Fry, in 1910.",
      },
    ] as L[],
  },

  /** II · Seurat: el zoom hacia los puntos. */
  seurat: {
    title: { es: "Un cuadro hecho de <em>puntos</em>.", en: "A painting made of <em>dots</em>." },
    work: "seurat-grande-jatte",
    zoomFocus: "62% 48%",
    paragraphs: [
      {
        es: "Georges Seurat tardó dos años en pintar Tarde de domingo en la isla de La Grande Jatte (1884–86). De lejos es un parque a orillas del Sena. De cerca, miles de pequeños toques de color, uno junto a otro.",
        en: "Georges Seurat spent two years painting A Sunday on La Grande Jatte (1884–86). From a distance it is a park by the Seine. Up close, thousands of small touches of colour, side by side.",
      },
      {
        es: "No mezclaba los colores en la paleta: los ponía juntos y dejaba que tu ojo los mezclara. A esa técnica se la llama <em>puntillismo</em>, y Seurat la estudió como un científico, en los tratados sobre el color de su época.",
        en: "He did not mix colours on the palette: he placed them together and let your eye do the mixing. The technique is called <em>pointillism</em>, and Seurat studied it like a scientist, in the colour treatises of his time.",
      },
    ] as L[],
  },

  /** III · El laboratorio de los puntos. */
  lab: {
    title: { es: "Mira cómo tu ojo <em>mezcla</em>.", en: "Watch your eye <em>mix</em>." },
    intro: {
      es: "Agranda los puntos y verás los pigmentos puros, uno al lado del otro: naranja junto a azul, amarillo junto a violeta. Achícalos y, sin que nada cambie en la pantalla, tu ojo vuelve a ver un parque. Compara con el color medio: el puro vibra más.",
      en: "Make the dots bigger and you will see the pure pigments side by side: orange next to blue, yellow next to violet. Make them smaller and, with nothing changing on screen, your eye sees a park again. Compare with the mean colour: the pure one vibrates more.",
    },
    labTitle: { es: "Los puntos", en: "The dots" },
    label: {
      es: "Laboratorio: La Grande Jatte vuelta a pintar con puntos de color",
      en: "Lab: La Grande Jatte repainted with dots of colour",
    },
    hint: {
      es: "Cambia el tamaño del punto y aléjate un paso de la pantalla.",
      en: "Change the dot size and step back from the screen.",
    },
    sizeLabel: { es: "Tamaño del punto", en: "Dot size" },
    modeLabel: { es: "Modo", en: "Mode" },
    modes: { mean: { es: "Color medio", en: "Mean colour" }, pure: { es: "Colores puros", en: "Pure colours" } },
    noGl: {
      es: "Tu navegador no admite WebGL2: aquí ves la obra original, sin el laboratorio.",
      en: "Your browser does not support WebGL2: here is the original painting, without the lab.",
    },
  },

  /** IV · Van Gogh: el color como emoción. */
  vanGogh: {
    title: { es: "El color como <em>emoción</em>.", en: "Colour as <em>emotion</em>." },
    work: "van-gogh-autorretrato",
    pair: {
      es: "Naranja y azul son complementarios: juntos, cada uno hace brillar más al otro.",
      en: "Orange and blue are complementary: side by side, each makes the other glow brighter.",
    },
    paragraphs: [
      {
        es: "Vincent van Gogh llegó a París en 1886 y vio los puntos de Seurat. En este autorretrato de 1887 los usa a su manera: trazos cortos de colores complementarios, naranja contra azul, que hacen vibrar toda la cara.",
        en: "Vincent van Gogh arrived in Paris in 1886 and saw Seurat’s dots. In this 1887 self-portrait he uses them his own way: short strokes of complementary colours, orange against blue, that make the whole face vibrate.",
      },
      {
        es: "Dos años después, en Saint-Rémy, pintó el Trigal con cipreses con pinceladas gruesas que se retuercen como llamas. Ya no le importa copiar el cielo: quiere que sientas el viento.",
        en: "Two years later, in Saint-Rémy, he painted Wheat Field with Cypresses in thick strokes that twist like flames. Copying the sky no longer matters to him: he wants you to feel the wind.",
      },
    ] as L[],
  },

  /** V · Cézanne y Gauguin. */
  others: {
    title: { es: "Dos caminos <em>más</em>.", en: "Two more <em>paths</em>." },
    items: [
      {
        work: "cezanne-manzanas",
        text: {
          es: "Paul Cézanne buscaba la estructura debajo de las cosas. En La cesta de manzanas, hacia 1893, la mesa se tuerce y las frutas se ven desde ángulos distintos a la vez. Escribió que había que tratar la naturaleza «por el cilindro, la esfera y el cono»: de ahí saldrá el Cubismo.",
          en: "Paul Cézanne looked for the structure beneath things. In The Basket of Apples, around 1893, the table tilts and the fruit is seen from different angles at once. He wrote that nature should be treated “through the cylinder, the sphere and the cone”: Cubism will grow from there.",
        },
      },
      {
        work: "gauguin-mahana",
        text: {
          es: "Paul Gauguin se fue lejos, a Tahití, buscando una pintura sin las reglas europeas. Pintó Mahana no atua en París en 1894, de vuelta de su primer viaje: colores planos, casi sin sombras, un paraíso más imaginado que observado.",
          en: "Paul Gauguin went far away, to Tahiti, looking for a painting free of European rules. He painted Mahana no atua in Paris in 1894, back from his first trip: flat colours, almost no shadows, a paradise more imagined than observed.",
        },
      },
    ] as { work: string; text: L }[],
  },

  /** VI · Lo que viene. */
  next: {
    title: { es: "Lo que viene <em>después</em>.", en: "What comes <em>next</em>." },
    text: {
      es: "Los colores de Van Gogh llevarán a los fauvistas; las formas de Cézanne, al Cubismo. Y en pocos años algunos pintores se preguntarán si un cuadro necesita representar algo. La respuesta será la abstracción.",
      en: "Van Gogh’s colours will lead to the Fauves; Cézanne’s forms, to Cubism. And within a few years some painters will ask whether a painting needs to depict anything at all. The answer will be abstraction.",
    },
    stopLabel: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** VII · El ticket. */
  ticket: {
    title: { es: "Has recorrido la sala del <em>Post-Impresionismo</em>.", en: "You have walked through the <em>Post-Impressionism</em> room." },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala del Post-Impresionismo", en: "Post-Impressionism room" },
    line: { es: "El color ya no copia: expresa.", en: "Colour no longer copies: it expresses." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
