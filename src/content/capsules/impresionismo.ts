import type { Locale } from "@/i18n/config";

/** Cápsula del Impresionismo: 3 a 5 minutos de lectura, en orden. Mismo formato que las demás salas. */

type L = Record<Locale, string>;

/** La serie de los almiares: misma escena, cuatro luces. La usan la entrada y el momento con scroll. */
export const haystacks: { work: string; light: L }[] = [
  { work: "monet-almiares", light: { es: "Final del verano", en: "End of summer" } },
  { work: "monet-almiares-otono", light: { es: "Final del día, otoño", en: "End of day, autumn" } },
  { work: "monet-almiar-nieve", light: { es: "Nieve, día nublado", en: "Snow, overcast day" } },
  { work: "monet-almiares-atardecer", light: { es: "Atardecer con nieve", en: "Sunset, snow" } },
];

export const impresionismo = {
  readingMinutes: 4,
  hero: {
    line: { es: "Salir del taller para pintar un instante.", en: "Leaving the studio to paint a moment." },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
    series: { es: "Monet, serie de los almiares, 1890–91", en: "Monet, Stacks of Wheat series, 1890–91" },
  },

  /** I · De dónde viene: la luz de taller. */
  before: {
    title: { es: "Durante siglos, la luz se pintó <em>dentro</em>.", en: "For centuries, light was painted <em>indoors</em>." },
    work: "la-tour-magdalena",
    paragraphs: [
      {
        es: "Desde el Barroco, la luz de un cuadro se construía en el taller: una ventana, una vela, el modelo quieto durante horas. La Academia de Bellas Artes de París premiaba ese acabado liso, sin una pincelada a la vista.",
        en: "Since the Baroque, the light in a painting was built in the studio: a window, a candle, a model holding still for hours. The Paris Academy of Fine Arts rewarded that smooth finish, without a visible brushstroke.",
      },
      {
        es: "Un invento pequeño lo cambió todo: el tubo de pintura de metal, patentado en 1841. Por primera vez, un pintor podía cargar sus colores y trabajar al aire libre, delante de lo que veía.",
        en: "A small invention changed everything: the metal paint tube, patented in 1841. For the first time, a painter could carry his colours and work outdoors, in front of what he saw.",
      },
    ] as L[],
  },

  /** II · La luz cambia: los almiares con el scroll. */
  series: {
    title: { es: "El mismo lugar, otra <em>luz</em>.", en: "The same place, another <em>light</em>." },
    paragraphs: [
      {
        es: "En 1890 y 1891, cerca de su casa en Giverny, Claude Monet pintó unos almiares una y otra vez: con sol de verano, al caer la tarde, bajo la nieve. Baja despacio: es la misma escena, y nunca es igual.",
        en: "In 1890 and 1891, near his home in Giverny, Claude Monet painted some haystacks again and again: in summer sun, at dusk, under snow. Scroll slowly: it is the same scene, and it is never the same.",
      },
      {
        es: "Lo que pinta no es el almiar: es la luz que lo toca en ese momento. Por eso trabajaba rápido, con varias telas a la vez, cambiando de una a otra cuando la luz cambiaba.",
        en: "What he paints is not the haystack: it is the light touching it at that moment. That is why he worked fast, with several canvases at once, switching from one to another as the light changed.",
      },
    ] as L[],
  },

  /** III · El nombre: la primera exposición. */
  name: {
    title: { es: "Un nombre que empezó como <em>burla</em>.", en: "A name that began as a <em>joke</em>." },
    text: {
      es: "En 1874, cansados de que la Academia los rechazara, estos pintores organizaron su propia exposición en el estudio del fotógrafo Nadar, en París. Un crítico, Louis Leroy, se burló de un cuadro de Monet titulado Impresión, sol naciente y llamó a todos «impresionistas». Ellos se quedaron con el nombre.",
      en: "In 1874, tired of being rejected by the Academy, these painters organised their own exhibition in the studio of the photographer Nadar, in Paris. A critic, Louis Leroy, mocked a painting by Monet called Impression, Sunrise and called them all “Impressionists”. They kept the name.",
    },
  },

  /** IV · La vida moderna: galería horizontal con el scroll. */
  modern: {
    title: { es: "Pintar el <em>ahora</em>.", en: "Painting the <em>now</em>." },
    intro: {
      es: "No pintaron dioses ni batallas: pintaron su propia ciudad, la que cambiaba delante de ellos.",
      en: "They did not paint gods or battles: they painted their own city, changing before their eyes.",
    },
    items: [
      {
        work: "monet-tren",
        text: {
          es: "Monet pidió permiso para pintar dentro de la estación Saint-Lazare en 1877. Le interesaba el vapor: una nube que la luz atraviesa y que no dura un segundo igual.",
          en: "Monet asked permission to paint inside the Saint-Lazare station in 1877. He was interested in the steam: a cloud the light passes through, never the same for a second.",
        },
      },
      {
        work: "caillebotte-lluvia",
        text: {
          es: "Gustave Caillebotte pintó los bulevares nuevos de París bajo la lluvia, con paraguas que se cruzan como en una foto. También compraba los cuadros de sus amigos cuando nadie lo hacía.",
          en: "Gustave Caillebotte painted Paris’s new boulevards in the rain, with umbrellas crossing like in a photograph. He also bought his friends’ paintings when no one else would.",
        },
      },
      {
        work: "renoir-remeros",
        text: {
          es: "Pierre-Auguste Renoir pintó un almuerzo de domingo a orillas del Sena: luz filtrada por un toldo, conversación, ocio. La vida moderna también era descansar.",
          en: "Pierre-Auguste Renoir painted a Sunday lunch by the Seine: light filtered through an awning, conversation, leisure. Modern life was also about resting.",
        },
      },
    ] as { work: string; text: L }[],
  },

  /** V · El laboratorio de la lupa. */
  lab: {
    title: { es: "Acércate a la <em>pincelada</em>.", en: "Get close to the <em>brushstroke</em>." },
    intro: {
      es: "Monet pintó los nenúfares de su jardín unas doscientas cincuenta veces. Pasa la lupa por esta tela de 1906: de lejos es agua y reflejo; de cerca, son trazos sueltos de color puro, uno encima de otro, sin una sola línea.",
      en: "Monet painted the water lilies in his garden around two hundred and fifty times. Pass the magnifier over this 1906 canvas: from afar it is water and reflection; up close, loose strokes of pure colour, one over another, without a single line.",
    },
    labTitle: { es: "La lupa", en: "The magnifier" },
    label: { es: "Laboratorio: una lupa sobre Nenúfares de Monet", en: "Lab: a magnifier over Monet’s Water Lilies" },
    hint: { es: "Mueve la lupa con el puntero, el dedo o las flechas del teclado.", en: "Move the magnifier with your pointer, finger or arrow keys." },
    zoomLabel: { es: "Aumento", en: "Zoom" },
  },

  /** VI · Berthe Morisot. */
  morisot: {
    title: { es: "La pincelada más <em>libre</em>.", en: "The <em>freest</em> brushstroke." },
    work: "morisot-tocador",
    paragraphs: [
      {
        es: "Berthe Morisot fue la única mujer en aquella primera exposición de 1874, y expuso en casi todas las siguientes. Como a muchas pintoras de su tiempo, no la dejaban pintar sola en cafés ni bulevares: pintó lo que tenía cerca.",
        en: "Berthe Morisot was the only woman in that first 1874 exhibition, and she showed in almost every one after it. Like many women painters of her time, she could not paint alone in cafés or on boulevards: she painted what was close at hand.",
      },
      {
        es: "En Mujer en su tocador, los blancos y rosas se deshacen en trazos rápidos, casi un dibujo. Es una de las pinceladas más sueltas de todo el grupo.",
        en: "In Woman at Her Toilette, the whites and pinks dissolve into quick strokes, almost a drawing. It is one of the loosest brushstrokes in the whole group.",
      },
    ] as L[],
  },

  /** VII · Lo que viene. */
  next: {
    title: { es: "Lo que viene <em>después</em>.", en: "What comes <em>next</em>." },
    text: {
      es: "Pintar el instante dejaba algo afuera: el orden, la estructura, la emoción. Los pintores que vinieron después aprendieron de los impresionistas y quisieron ir más allá. A ellos los llamaríamos postimpresionistas.",
      en: "Painting the moment left something out: order, structure, emotion. The painters who came next learned from the Impressionists and wanted to go further. We would call them Post-Impressionists.",
    },
    stopLabel: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** VIII · El ticket. */
  ticket: {
    title: { es: "Has recorrido la sala del <em>Impresionismo</em>.", en: "You have walked through the <em>Impressionism</em> room." },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala del Impresionismo", en: "Impressionism room" },
    line: { es: "Salir del taller para pintar un instante.", en: "Leaving the studio to paint a moment." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
