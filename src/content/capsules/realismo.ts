import type { Locale } from "@/i18n/config";

/** Cápsula del Realismo: 4 minutos de lectura, en orden. Cuarta parada de la Ruta 3. */
type L = Record<Locale, string>;

export const realismo = {
  readingMinutes: 5,
  hero: {
    work: "daumier-vagon",
    line: {
      es: "Pintar lo que se ve, sin idealizar.",
      en: "Painting what you see, without idealising it.",
    },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · De dónde viene: bajar de las tormentas románticas al mundo cotidiano. */
  before: {
    title: {
      es: "«Enséñame un ángel y te lo <em>pintaré</em>.»",
      en: "“Show me an angel and I will <em>paint</em> one.”",
    },
    work: "turner-balleneros",
    paragraphs: [
      {
        es: "Esa frase de Gustave Courbet resumió el giro de mediados del siglo XIX. Con las revoluciones de 1848 en la calle y la fotografía recién inventada, seguir pintando héroes griegos o tormentas sublimes empezó a parecer una forma de apartar la vista.",
        en: "That line from Gustave Courbet summed up the mid-nineteenth-century turn. With the revolutions of 1848 in the streets and photography newly invented, painting Greek heroes or sublime storms began to feel like looking away.",
      },
      {
        es: "El Realismo decidió pintar solo lo que el pintor podía ver y tocar: campesinos, mercados, trenes y rostros cansados. Y les dio el mismo tamaño de lienzo que antes se reservaba a reyes y batallas.",
        en: "Realism chose to paint only what the artist could see and touch: farm workers, markets, trains and tired faces. And it gave them the same canvas scale once reserved for kings and battles.",
      },
      {
        es: "En el siglo XIX, ese gesto era también político: poner a un obrero o a una cajera en el centro de un cuadro monumental significaba afirmar que su vida valía tanto como la de un emperador.",
        en: "In the nineteenth century, that choice was also political: placing a labourer or a cashier at the centre of a monumental canvas meant declaring their life mattered as much as an emperor’s.",
      },
    ] as L[],
  },

  /** II · Zoom anclado: el escándalo del Pabellón del Realismo (1855). */
  scandal: {
    title: {
      es: "El escándalo de pintar la <em>verdad</em>.",
      en: "The scandal of painting the <em>truth</em>.",
    },
    work: "courbet-gregoire",
    zoomFocus: "50% 35%",
    paragraphs: [
      {
        es: "En 1855, el jurado oficial de la Exposición Universal de París rechazó varios lienzos de Gustave Courbet por considerarlos «feos» y «vulgares». En lugar de rendirse, Courbet alquiló un solar justo enfrente, levantó una barraca de madera y colgó un cartel gigante: <em>El Pabellón del Realismo</em>.",
        en: "In 1855, the official jury of the Paris World’s Fair rejected several of Gustave Courbet’s canvases as “ugly” and “vulgar”. Instead of backing down, Courbet rented a plot right across the street, built a wooden shed and hung a giant sign: <em>The Pavilion of Realism</em>.",
      },
      {
        es: "Fue la primera exposición individual e independiente de la historia moderna. En obras como Mère Grégoire —la cajera de una cervecería que frecuentaba— Courbet no suaviza arrugas ni inventa poses: la pintura dice la verdad sin pedir permiso al Salón.",
        en: "It was the first independent solo exhibition in modern history. In paintings like Mère Grégoire — the cashier at a beer hall he frequented — Courbet smooths no wrinkles and invents no poses: painting tells the truth without asking the Salon’s permission.",
      },
    ] as L[],
  },

  /** II · Dignidad en lo cotidiano: pasos anclados sobre El vagón de tercera clase. */
  train: {
    title: {
      es: "Sin poses ni <em>disfraces</em>.",
      en: "No poses, no <em>costumes</em>.",
    },
    intro: {
      es: "En 1864, Honoré Daumier pintó un viaje en tren en el vagón más barato de París. No hay héroes ni moraleja: solo personas reales compartiendo un banco de madera.",
      en: "In 1864, Honoré Daumier painted a train ride in Paris’s cheapest carriage. There are no heroes and no moral: just real people sharing a wooden bench.",
    },
    work: "daumier-vagon",
    steps: [
      {
        title: { es: "Tres generaciones en silencio", en: "Three generations in silence" },
        text: {
          es: "En primer plano, una mujer mayor sujeta su cesta con las dos manos, una madre sostiene a su bebé y un niño duerme apoyado en el hombro. Nadie posa para el pintor.",
          en: "In the foreground, an older woman grips her basket with both hands, a mother holds her baby and a boy sleeps against her shoulder. Nobody poses for the painter.",
        },
      },
      {
        title: { es: "Luz gris de ventanilla", en: "Grey window light" },
        text: {
          es: "No hay focos teatrales ni halos dorados. Entra la luz fría de la ventana del vagón y dibuja las arrugas, las manos grandes y las ropas gastadas tal como son.",
          en: "There are no stage spotlights or golden halos. Cold daylight enters through the carriage window and traces wrinkles, large hands and worn coats as they really are.",
        },
      },
      {
        title: { es: "La nueva multitud urbana", en: "The new urban crowd" },
        text: {
          es: "Detrás, los pasajeros de pie con sombreros se apiñan en la sombra. Daumier retrata la vida moderna de la clase trabajadora con la misma dignidad que un retrato oficial.",
          en: "Behind them, standing passengers in hats crowd into the shade. Daumier paints modern working-class life with the same dignity as an official portrait.",
        },
      },
    ] as { title: L; text: L }[],
  },

  /** III · Galería horizontal: el trabajo y la calle a tamaño real. */
  work: {
    title: {
      es: "El mundo tal como <em>es</em>.",
      en: "The world as it <em>is</em>.",
    },
    intro: {
      es: "De los mercados de caballos a las cervecerías de París, estos pintores convirtieron el trabajo diario en tema principal de la historia del arte.",
      en: "From horse markets to Parisian brasseries, these painters turned daily work into the main subject of art history.",
    },
    items: [
      {
        work: "bonheur-caballos",
        text: {
          es: "Rosa Bonheur dedicó cinco metros de lienzo a La feria de caballos (1852–1855). Para dibujarlos del natural en el mercado de París, pidió un permiso policial especial que le dejaba vestir pantalones.",
          en: "Rosa Bonheur devoted a five-metre canvas to The Horse Fair (1852–55). To sketch from life at the Paris horse market, she obtained special police permission to wear trousers.",
        },
      },
      {
        work: "millet-ternero",
        text: {
          es: "En 1864, Jean-François Millet pintó a dos campesinos cargando un ternero recién nacido en una camilla. Un gesto humilde del campo adquiere la calma solemne de una procesión.",
          en: "In 1864, Jean-François Millet painted two farmers carrying a newborn calf on a litter. A humble farm chore takes on the solemn calm of a procession.",
        },
      },
      {
        work: "courbet-gregoire",
        text: {
          es: "Gustave Courbet retrató a Mère Grégoire, cajera de una cervecería de París, con su libro de cuentas y sus monedas sobre el mostrador: sin suavizar rasgos ni inventar nobleza.",
          en: "Gustave Courbet painted Mère Grégoire, cashier of a Parisian beer hall, with her ledger and coins on the counter: softening no features and inventing no nobility.",
        },
      },
      {
        work: "courbet-loro",
        text: {
          es: "Incluso en un desnudo clásico como Mujer con loro (1866), Courbet provocó escándalo por pintar un cuerpo de carne y hueso, con el pelo suelto y sin la perfección helada de la Academia.",
          en: "Even in a classic nude like Woman with a Parrot (1866), Courbet caused a scandal by painting a flesh-and-blood body, hair tumbling loose, without the Academy’s polished perfection.",
        },
      },
    ] as { work: string; text: L }[],
  },

  /** IV · El laboratorio: el encuadre fotográfico sobre La feria de caballos. */
  lab: {
    title: {
      es: "Cambia el encuadre y cambia el <em>protagonista</em>.",
      en: "Change the framing, and the <em>subject</em> changes.",
    },
    intro: {
      es: "El Realismo creció junto a la fotografía: recortar la mirada sobre un instante concreto cambia por completo la historia. Explora La feria de caballos de Rosa Bonheur —un lienzo de cinco metros— con el visor o elige un detalle.",
      en: "Realism grew up alongside photography: cropping the eye onto one lived moment changes the whole story. Explore Rosa Bonheur’s The Horse Fair — a five-metre canvas — with the viewfinder or pick a detail.",
    },
    work: "bonheur-caballos",
    labTitle: { es: "El visor realista", en: "The realist viewfinder" },
    label: {
      es: "Laboratorio: mueve el visor o elige un detalle sobre La feria de caballos de Rosa Bonheur para ver cómo el encuadre cambia la escena",
      en: "Lab: move the viewfinder or pick a detail on Rosa Bonheur’s The Horse Fair to see how framing changes the scene",
    },
    hint: {
      es: "Arrastra sobre el cuadro, usa las flechas del teclado o pulsa una vista para acercarte al lienzo de cinco metros.",
      en: "Drag across the painting, use keyboard arrow keys or pick a view to zoom into the five-metre canvas.",
    },
    views: [
      { id: "all", name: { es: "Lienzo entero (5 m)", en: "Full canvas (5 m)" }, x: 0.5, y: 0.5, zoom: 1,
        note: { es: "Un mercado callejero pintado al tamaño de una batalla histórica.", en: "A street market painted at the scale of a history battle." } },
      { id: "grooms", name: { es: "El esfuerzo", en: "The effort" }, x: 0.24, y: 0.58, zoom: 2.3,
        note: { es: "Los tratantes con blusón azul se inclinan para contener a los caballos.", en: "Handlers in blue smocks lean back to hold the rearing horses." } },
      { id: "horses", name: { es: "Los percherones", en: "The Percherons" }, x: 0.54, y: 0.54, zoom: 2.3,
        note: { es: "Anatomía estudiada durante meses en mataderos y mercados de París.", en: "Anatomy studied for months in Paris markets and stables." } },
      { id: "paris", name: { es: "París al fondo", en: "Paris behind" }, x: 0.78, y: 0.28, zoom: 2.4,
        note: { es: "La cúpula de la Salpêtrière sitúa la escena en un lugar real y reconocible.", en: "The dome of the Salpêtrière grounds the scene in a real, recognisable place." } },
    ] as { id: string; name: L; x: number; y: number; zoom: number; note: L }[],
  },

  /** V · La fotografía y el puente hacia el Impresionismo. */
  camera: {
    title: {
      es: "Cuando la cámara entró en el <em>taller</em>.",
      en: "When the camera entered the <em>studio</em>.",
    },
    work: "millet-rastrillo",
    paragraphs: [
      {
        es: "En 1839 se había anunciado el <em>daguerrotipo</em>, el primer proceso fotográfico práctico. De pronto, una máquina podía copiar un rostro o una calle con más exactitud que cualquier pincel.",
        en: "In 1839 the <em>daguerreotype</em>, the first practical photographic process, had been announced. Suddenly a machine could copy a face or a street more accurately than any brush.",
      },
      {
        es: "Lejos de matar a la pintura, la fotografía la liberó: enseñó a los pintores a cortar escenas de forma espontánea y a valorar el instante real. Quince años después, los impresionistas darían el siguiente paso al aire libre.",
        en: "Far from killing painting, photography freed it: it taught painters to crop scenes spontaneously and value the lived instant. Fifteen years later, the Impressionists would take the next step outdoors.",
      },
    ] as L[],
  },

  /** VI · Lo que viene después: Simbolismo (Parada V de la Ruta 3). */
  next: {
    title: {
      es: "Cuando lo visible ya no <em>basta</em>.",
      en: "When the visible is no longer <em>enough</em>.",
    },
    text: {
      es: "A finales del siglo XIX, algunos artistas sintieron que retratar el mundo exterior se había vuelto demasiado literal. Volvieron hacia dentro para pintar sueños, mitos y misterios: nacía el Simbolismo.",
      en: "By the late nineteenth century, some artists felt that depicting the outer world had grown too literal. They turned inward to paint dreams, myths and mysteries: Symbolism was born.",
    },
    stopLabel: { es: "Próxima parada, en preparación", en: "Next stop, in preparation" },
    stopOpen: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** VI · Ticket de la sala. */
  ticket: {
    title: {
      es: "Has recorrido la sala del <em>Realismo</em>.",
      en: "You have walked through the <em>Realism</em> room.",
    },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala del Realismo", en: "Realism room" },
    line: { es: "Pintar lo que se ve, sin idealizar.", en: "Painting what you see, without idealising." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
