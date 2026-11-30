import type { Locale } from "@/i18n/config";

/** Cápsula del Romanticismo: 4 minutos de lectura, en orden. Tercera parada de la Ruta 3. */
type L = Record<Locale, string>;

export const romanticismo = {
  readingMinutes: 5,
  hero: {
    work: "friedrich-luna",
    line: {
      es: "Manda la emoción: tormentas, ruinas y lo sublime.",
      en: "Emotion rules: storms, ruins and the sublime.",
    },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · De dónde viene: rebelión contra la frialdad neoclásica. */
  before: {
    title: {
      es: "La razón tenía reglas; la emoción, <em>no</em>.",
      en: "Reason had rules; emotion did <em>not</em>.",
    },
    work: "david-socrates",
    paragraphs: [
      {
        es: "Durante décadas, el Neoclasicismo había exigido orden, líneas limpias y calma de mármol. Pero tras las guerras de Napoleón y la llegada de las primeras fábricas, aquella serenidad empezó a sentirse fría y lejana.",
        en: "For decades, Neoclassicism had demanded order, clean lines and marble calm. Yet after Napoleon’s wars and the rise of the first factories, that serenity began to feel cold and distant.",
      },
      {
        es: "Una nueva generación de pintores prefirió la noche al mediodía, el viento a la geometría y la imaginación a las normas de la Academia. En el Romanticismo, el cuadro ya no demuestra una idea: transmite lo que se siente.",
        en: "A new generation of painters chose night over noon, wind over geometry and imagination over Academy rules. In Romanticism, a painting no longer proves an idea: it conveys what is felt.",
      },
      {
        es: "También nació aquí la figura moderna del artista solitario e incomprendido: alguien que no pinta para agradar a un rey ni a una academia, sino para seguir su propia voz interior.",
        en: "Here too was born the modern image of the solitary, misunderstood artist: someone who paints not to please a king or an academy, but to follow an inner voice.",
      },
    ] as L[],
  },

  /** II · Zoom anclado: la guerra entre el color y la línea en Delacroix. */
  colourWar: {
    title: {
      es: "La guerra entre la línea y el <em>color</em>.",
      en: "The war between line and <em>colour</em>.",
    },
    work: "delacroix-leones",
    zoomFocus: "52% 48%",
    paragraphs: [
      {
        es: "En el París del siglo XIX se libró una batalla famosa entre dos bandos: los seguidores de Ingres, que defendían el dibujo frío y exacto, y los de Eugène Delacroix, que apostaban por el color vivo y el movimiento.",
        en: "In nineteenth-century Paris, a famous battle broke out between two camps: followers of Ingres, who championed cool, exact drawing, and those of Eugène Delacroix, who stood for vivid colour and motion.",
      },
      {
        es: "Acércate a Caza de leones: no hay contornos quietos ni poses de estatua. Delacroix lanza diagonales que se cruzan y enfrenta rojos, verdes y amarillos con pinceladas rápidas. A esa libertad del gesto —donde se nota el pulso del pintor— se le llama <em>pincelada expresiva</em>.",
        en: "Step close to Lion Hunt: there are no quiet outlines or statue-like poses. Delacroix throws crossing diagonals and sets reds, greens and yellows against each other in swift strokes. That visible pulse of the painter’s hand is called <em>expressive brushwork</em>.",
      },
    ] as L[],
  },

  /** II · Lo sublime: pasos anclados sobre Dos hombres contemplando la luna. */
  sublime: {
    title: {
      es: "Pequeños frente a lo <em>inmenso</em>.",
      en: "Small before the <em>immense</em>.",
    },
    intro: {
      es: "Los románticos llamaron «lo sublime» a esa mezcla de asombro y vértigo que sentimos ante una montaña, una tormenta o la noche. En pintura, se logra cambiando la escala.",
      en: "The Romantics called “the sublime” that mix of awe and vertigo we feel before a mountain, a storm or the night sky. In painting, it is achieved by changing scale.",
    },
    work: "friedrich-luna",
    steps: [
      {
        title: { es: "Mirar de espaldas", en: "Seen from behind" },
        text: {
          es: "Caspar David Friedrich coloca a sus dos caminantes de espaldas. No nos miran: miran el abismo nocturno y nos invitan a ver el mundo a través de sus ojos.",
          en: "Caspar David Friedrich places his two walkers with their backs to us. They do not look at us: they gaze into the night abyss and invite us to see through their eyes.",
        },
      },
      {
        title: { es: "La naturaleza que desborda", en: "Nature overwhelming" },
        text: {
          es: "Un roble muerto con las raíces al aire y una roca gigantesca rodean a las figuras. El ser humano ya no es la medida de todas las cosas: es apenas una silueta.",
          en: "A dead oak with exposed roots and a towering boulder dwarf the figures. Humanity is no longer the measure of all things: it is barely a silhouette.",
        },
      },
      {
        title: { es: "Un paisaje interior", en: "An inner landscape" },
        text: {
          es: "Al fondo, una luna creciente tiñe de ámbar la penumbra. El paisaje deja de ser un decorado detrás de la historia: el paisaje es el protagonista.",
          en: "In the distance, a crescent moon tints the dusk with amber. Landscape stops being a backdrop behind the story: the landscape is the subject.",
        },
      },
    ] as { title: L; text: L }[],
  },

  /** III · Galería horizontal: tormenta, pasión y cielo. */
  storm: {
    title: {
      es: "El cielo se vuelve <em>tormenta</em>.",
      en: "The sky turns into a <em>storm</em>.",
    },
    intro: {
      es: "En Inglaterra y Francia, el color y la pincelada suelta rompieron los contornos: el aire, el agua y el peligro ocuparon el centro del lienzo.",
      en: "In Britain and France, loose brushwork and colour broke open the outlines: air, water and danger took the centre of the canvas.",
    },
    items: [
      {
        work: "turner-barcas",
        text: {
          es: "J. M. W. Turner pintó el mar del Norte bajo nubes pesadas: las barcas se inclinan con el oleaje mientras una franja de luz pálida intenta abrirse paso entre la bruma.",
          en: "J. M. W. Turner painted the North Sea beneath heavy clouds: fishing boats tilt in the swell while a band of pale light tries to break through the mist.",
        },
      },
      {
        work: "turner-balleneros",
        text: {
          es: "En Balleneros (c. 1845), Turner disuelve casi por completo el dibujo. El barco, la ballena y el cielo se funden en un torbellino de espuma y luz que anuncia el arte moderno.",
          en: "In Whalers (c. 1845), Turner dissolves drawing almost completely. Ship, whale and sky merge into a vortex of spray and light that points toward modern art.",
        },
      },
      {
        work: "delacroix-leones",
        text: {
          es: "Eugène Delacroix fue el gran rival de Ingres: frente a la línea fría, eligió el color ardiente, las diagonales violentas y el movimiento imparable de una cacería en pleno caos.",
          en: "Eugène Delacroix was Ingres’s great rival: against cool line, he chose burning colour, violent diagonals and the unstoppable motion of a hunt in full chaos.",
        },
      },
      {
        work: "constable-stoke",
        text: {
          es: "John Constable estudió las nubes como un meteorólogo y las pintó como un poeta: decía que el cielo es «el órgano principal del sentimiento» en cualquier paisaje.",
          en: "John Constable studied clouds like a meteorologist and painted them like a poet: he called the sky “the chief organ of sentiment” in any landscape.",
        },
      },
    ] as { work: string; text: L }[],
  },

  /** IV · El laboratorio: construir lo sublime (tormenta + escala). */
  lab: {
    title: {
      es: "Sube la tormenta y mide lo <em>sublime</em>.",
      en: "Raise the storm and feel the <em>sublime</em>.",
    },
    intro: {
      es: "Los pintores románticos usaban dos resortes para sobrecoger al espectador: envolver la escena en atmósfera cambiante y empequeñecer la presencia humana frente a un cielo inmenso. Pruébalo sobre Balleneros de Turner.",
      en: "Romantic painters used two levers to overwhelm the viewer: wrapping the scene in shifting atmosphere and shrinking the human presence beneath an immense sky. Try both on Turner’s Whalers.",
    },
    work: "turner-balleneros",
    labTitle: { es: "La tormenta y la escala", en: "Storm and scale" },
    label: {
      es: "Laboratorio: ajusta la fuerza de la tormenta y la altura del horizonte sobre Balleneros de Turner para experimentar lo sublime",
      en: "Lab: adjust storm intensity and horizon height on Turner’s Whalers to experience the sublime",
    },
    hint: {
      es: "Mueve los dos controles: la tormenta disuelve los contornos en niebla y luz; bajar el horizonte vuelve inmenso el cielo.",
      en: "Move both sliders: the storm dissolves outlines into mist and light; lowering the horizon makes the sky immense.",
    },
    stormLabel: { es: "Fuerza de la tormenta", en: "Storm intensity" },
    calmEnd: { es: "Calma clara", en: "Clear calm" },
    stormEnd: { es: "Tormenta sublime", en: "Sublime storm" },
    skyLabel: { es: "Inmensidad del cielo", en: "Scale of the sky" },
    closeEnd: { es: "Escala cercana", en: "Close scale" },
    vastEnd: { es: "Cielo infinito", en: "Vast sky" },
  },

  /** V · El cielo como refugio frente a las chimeneas industriales. */
  nature: {
    title: {
      es: "Mirar las nubes como un <em>diario</em>.",
      en: "Reading clouds like a <em>diary</em>.",
    },
    work: "constable-stoke",
    paragraphs: [
      {
        es: "Hasta entonces, la Academia consideraba el paisaje un género menor, por debajo de los cuadros de historia o mitología. El Romanticismo lo subió al primer puesto justo cuando la Revolución Industrial empezaba a cubrir de humo el campo inglés.",
        en: "Until then, the Academy ranked landscape as a minor genre, below history or mythology. Romanticism raised it to the top just as the Industrial Revolution began to cover the English countryside in smoke.",
      },
      {
        es: "John Constable salía al campo a pintar estudios de nubes al óleo en menos de una hora y anotaba detrás la fecha, la hora exacta y la dirección del viento. Sin saberlo, estaba abriendo el camino que cincuenta años después tomarían los impresionistas.",
        en: "John Constable went outdoors to paint oil studies of clouds in under an hour, writing the date, exact time and wind direction on the back. Without knowing it, he was opening the path the Impressionists would take fifty years later.",
      },
    ] as L[],
  },

  /** VI · Lo que viene después: Realismo (Parada IV de la Ruta 3). */
  next: {
    title: {
      es: "Después de soñar, mirar el <em>suelo</em>.",
      en: "After dreaming, looking at the <em>ground</em>.",
    },
    text: {
      es: "A mediados del siglo XIX, con las revoluciones de 1848 y la fotografía recién nacida, una nueva generación bajó la vista de las nubes y las ruinas para pintar el mundo tal como era: obreros, campos y gente común, sin adornos.",
      en: "By the mid-nineteenth century, with the revolutions of 1848 and the birth of photography, a new generation lowered its gaze from clouds and ruins to paint the world as it really was: workers, fields and ordinary people, unidealised.",
    },
    stopLabel: { es: "Próxima parada, en preparación", en: "Next stop, in preparation" },
    stopOpen: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** VI · Ticket de la sala. */
  ticket: {
    title: {
      es: "Has recorrido la sala del <em>Romanticismo</em>.",
      en: "You have walked through the <em>Romanticism</em> room.",
    },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala del Romanticismo", en: "Romanticism room" },
    line: { es: "Tormentas, emoción y lo sublime.", en: "Storms, emotion and the sublime." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
