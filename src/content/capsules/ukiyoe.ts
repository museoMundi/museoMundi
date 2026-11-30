import type { Locale } from "@/i18n/config";

type Bi = Record<Locale, string>;
type WorkSlug = string;

/** Sala del Ukiyo-e — Cuarta parada de la Ruta 4 (Más allá de la ventana). */
export const ukiyoe = {
  readingMinutes: 5,
  hero: {
    work: "hokusai-ola" as WorkSlug,
    back: { es: "Todas las salas", en: "All rooms" } as Bi,
    reading: { es: "min de lectura", en: "min read" } as Bi,
    line: {
      es: "Imágenes del mundo flotante: tinta, madera de cerezo y el instante que pasa.",
      en: "Pictures of the floating world: ink, cherrywood and the passing moment.",
    } as Bi,
  },

  before: {
    work: "bronzino-joven" as WorkSlug,
    title: {
      es: "Del óleo único al <em>papel</em> para todos.",
      en: "From one-off oils to <em>paper</em> for everyone.",
    } as Bi,
    paragraphs: [
      {
        es: "Mientras la pintura europea colgaba en palacios e iglesias como objeto único, en Edo —la actual Tokio— una ciudad de un millón de habitantes inventó un arte urbano, barato y multiplicable. Una estampa ukiyo-e costaba lo mismo que un cuenco de fideos y circulaba por calles, teatros y casas de té.",
        en: "While European painting hung inside palaces and churches as a unique treasure, Edo —modern Tokyo— grew into a metropolis of a million people and invented an urban, affordable, reproducible art. A ukiyo-e woodblock print cost about as much as a bowl of noodles and circulated through streets, theaters and tea houses.",
      },
      {
        es: "La palabra <em>ukiyo</em> nació en el budismo para nombrar este mundo pasajero y triste; los comerciantes de Edo le cambiaron un carácter para volverla el «mundo flotante»: el placer de mirar un chaparrón, una estrella de kabuki o la nieve antes de que se derrita. Ningún maestro trabajaba solo: el editor (<em>hanmoto</em>), el dibujante (<em>eshi</em>), el tallador (<em>horishi</em>) y el impresor (<em>surishi</em>) hacían nacer cada hoja entre cuatro manos.",
        en: "The word <em>ukiyo</em> began in Buddhism to name this sorrowful, transient world; Edo merchants swapped a character to turn it into the “floating world” — the joy of watching a sudden downpour, a kabuki star, or snow before it melts. No master worked alone: publisher (<em>hanmoto</em>), artist (<em>eshi</em>), carver (<em>horishi</em>) and printer (<em>surishi</em>) brought every sheet to life together.",
      },
    ] as Bi[],
  },

  rain: {
    work: "hiroshige-lluvia" as WorkSlug,
    zoomFocus: "50% 42%",
    title: {
      es: "Cortar la <em>lluvia</em> en madera.",
      en: "Carving the <em>rain</em> into wood.",
    } as Bi,
    paragraphs: [
      {
        es: "En 1857, Utagawa Hiroshige dibujó un aguacero repentino sobre el puente Shin-Ōhashi. No hay sombras proyectadas ni perspectiva académica: el puente cruza en diagonal, los peatones se encogen bajo sombreros de paja y el cielo se oscurece con un degradado frotado a mano sobre la madera llamado <em>bokashi</em>.",
        en: "In 1857, Utagawa Hiroshige designed a sudden downpour over Shin-Ōhashi Bridge. There are no cast shadows and no academic vanishing point: the bridge slices diagonally across the sheet, pedestrians hunch beneath straw hats, and the sky darkens with a hand-wiped ink gradient called <em>bokashi</em>.",
      },
      {
        es: "Para que la lluvia pareciera audible, el tallador esculpió dos planchas distintas de finísimas líneas negras que se cruzan con ángulos casi paralelos. Treinta años después, Vincent van Gogh copió esta misma estampa al óleo en París.",
        en: "To make the rain feel audible, the carver cut two separate blocks of razor-thin black lines crossing at slight angles. Thirty years later, Vincent van Gogh copied this very print in oil in Paris.",
      },
    ] as Bi[],
  },

  wave: {
    work: "hokusai-ola" as WorkSlug,
    title: {
      es: "Anatomía de una <em>ola</em>.",
      en: "Anatomy of a <em>wave</em>.",
    } as Bi,
    intro: {
      es: "La gran ola de Kanagawa parece espontánea, pero cada curva fue calculada para la gubia y el papel. Baja para leer sus tres secretos.",
      en: "The Great Wave off Kanagawa feels spontaneous, yet every curve was calculated for the gouge and the paper. Scroll to read its three secrets.",
    } as Bi,
    steps: [
      {
        title: { es: "El vacío que pesa", en: "The emptiness that weighs" } as Bi,
        text: {
          es: "En el ukiyo-e no hace falta cubrir cada centímetro con pintura. El papel washi sin entintar hace de espuma, bruma y silencio: en la estética japonesa, el espacio vacío (ma) sostiene la composición con la misma fuerza que el trazo.",
          en: "In ukiyo-e, you never need to cover every inch with pigment. Uninked washi paper acts as foam, mist and silence: in Japanese aesthetics, negative space (ma) holds the composition together just as firmly as the line.",
        } as Bi,
      },
      {
        title: { es: "El azul que llegó en barco", en: "The blue that arrived by ship" } as Bi,
        text: {
          es: "Hasta 1829 los azules vegetales se decoloraban rápido. La llegada del azul de Prusia (bero-ai) desde Europa a través del puerto holandés de Nagasaki permitió a Hokusai estampar tres tonos profundos de índigo que hicieron estallar su serie del monte Fuji.",
          en: "Until 1829, vegetable blues faded quickly. The arrival of Prussian blue (bero-ai) from Europe via the Dutch trading post at Nagasaki let Hokusai print three rich tiers of indigo, sparking the smash-hit Mount Fuji series.",
        } as Bi,
      },
      {
        title: { es: "Dos mundos en una curva", en: "Two worlds in one curve" } as Bi,
        text: {
          es: "Tres barcas rápidas de transporte de pescado se hunden en el hueco de la ola mientras sus remeros se pegan a la madera. Al fondo, el monte Fuji parece otra ola quieta y nevada: toda la escena gira como un equilibrio de movimiento y calma.",
          en: "Three fast fish-transport boats dive into the hollow of the wave as their oarsmen cling to the timber. In the distance, Mount Fuji echoes the swell as a still, snow-capped peak: the entire print turns in balance between motion and calm.",
        } as Bi,
      },
    ],
  },

  masters: {
    title: {
      es: "Cuatro ventanas del <em>mundo flotante</em>.",
      en: "Four windows of the <em>floating world</em>.",
    } as Bi,
    intro: {
      es: "Del paisaje icónico al retrato teatral: cada género desarrolló su propia línea, su paleta y su público en las calles de Edo.",
      en: "From iconic landscapes to theatrical portraits: each genre forged its own line, palette and audience on the streets of Edo.",
    } as Bi,
    items: [
      {
        work: "hokusai-fuji-rojo" as WorkSlug,
        text: {
          es: "Fūkeiga (paisaje): en el Fuji rojo bastan tres bloques —azul de Prusia arriba, bosque verde abajo y el volcán encendido por el amanecer de otoño.",
          en: "Fūkeiga (landscape): in Red Fuji three blocks are enough — Prussian blue above, pine green below, and the volcano lit by an autumn dawn.",
        } as Bi,
      },
      {
        work: "utamaro-espejo" as WorkSlug,
        text: {
          es: "Bijin-ga (bellezas): Kitagawa Utamaro acerca el encuadre y envuelve peinados, kimonos y gestos cotidianos con líneas fluidas de tinta sumi sin volumen escultórico.",
          en: "Bijin-ga (beauties): Kitagawa Utamaro brings the frame close, wrapping hairpins, kimonos and quiet gestures in flowing sumi lines without sculptural shading.",
        } as Bi,
      },
      {
        work: "sharaku-actor" as WorkSlug,
        text: {
          es: "Yakusha-e (kabuki): en apenas diez meses de 1794, Tōshūsai Sharaku revolucionó el cartel teatral con gestos afilados sobre fondos oscuros de mica.",
          en: "Yakusha-e (kabuki): during a mysterious ten-month career in 1794, Tōshūsai Sharaku electrified theater posters with sharp expressions over dark mica grounds.",
        } as Bi,
      },
      {
        work: "hiroshige-lluvia" as WorkSlug,
        text: {
          es: "Meisho-e (vistas de Edo): en el puente Shin-Ōhashi el clima se convierte en protagonista absoluto: lluvia tallada, río gris y transeúntes sorprendidos por el instante.",
          en: "Meisho-e (views of Edo): on Shin-Ōhashi Bridge weather itself takes center stage — carved rain, a slate river and commuters caught mid-stride.",
        } as Bi,
      },
    ],
  },

  lab: {
    fujiWork: "hokusai-fuji-rojo" as WorkSlug,
    waveWork: "hokusai-ola" as WorkSlug,
    title: {
      es: "Imprimir <em>plancha por plancha</em>.",
      en: "Printing <em>block by block</em>.",
    } as Bi,
    intro: {
      es: "Una estampa ukiyo-e nunca se pinta con pincel sobre la hoja: se imprime color por color desde planchas de cerezo, alineando el papel contra una muesca en L llamada kentō. Activa o apaga cada plancha, desplaza el registro y aplica el degradado bokashi.",
      en: "A ukiyo-e print is never brushed directly onto the sheet: it is pressed colour by colour from cherrywood blocks, aligning every sheet against an L-shaped notch called kentō. Toggle each block, shift the registration and wipe on a bokashi gradient.",
    } as Bi,
    labTitle: { es: "Las planchas de madera", en: "The woodblocks" } as Bi,
    label: {
      es: "Laboratorio de xilografía japonesa: separación de planchas, registro kentō y degradado bokashi",
      en: "Japanese woodblock printmaking lab: colour block separation, kentō registration and bokashi gradient",
    } as Bi,
    hint: {
      es: "Activa las planchas · desplaza el kentō · añade bokashi",
      en: "Toggle blocks · shift kentō · add bokashi",
    } as Bi,
    blocks: {
      sumi: { es: "Contorno (sumi)", en: "Keyblock (sumi)" } as Bi,
      blue: { es: "Azul de Prusia", en: "Prussian blue" } as Bi,
      warm: { es: "Ocre y bermellón", en: "Ochre & vermilion" } as Bi,
    },
    kentoLabel: { es: "Desfase de kentō", en: "Kentō misalignment" } as Bi,
    bokashiLabel: { es: "Degradado bokashi", en: "Bokashi gradient" } as Bi,
    workSwitch: {
      fuji: { es: "Fuji rojo", en: "Red Fuji" } as Bi,
      wave: { es: "La gran ola", en: "The Great Wave" } as Bi,
    },
    reset: { es: "Alinear registro", en: "Align registration" } as Bi,
  },

  legacy: {
    work: "hokusai-fuji-rojo" as WorkSlug,
    title: {
      es: "El papel que <em>rompió</em> la ventana europea.",
      en: "The paper that <em>broke</em> the European window.",
    } as Bi,
    paragraphs: [
      {
        es: "Cuando Japón reabrió sus puertos en 1854, cientos de estampas ukiyo-e viajaron a París —a veces incluso como papel de embalaje para porcelanas—. Para los pintores europeos fueron una revelación: colores planos, encuadres cortados por el borde y una composición libre de la perspectiva del Renacimiento.",
        en: "When Japan reopened its ports in 1854, hundreds of ukiyo-e prints reached Paris — sometimes tucked inside crates as wrapping paper for porcelain. For European painters they were a shock: flat colour planes, abrupt edge crops and compositions freed from Renaissance perspective.",
      },
      {
        es: "Claude Monet coleccionó más de doscientas estampas, Edgar Degas adoptó sus cortes diagonales y Vincent van Gogh soñó con mirar la Provenza con ojos japoneses. De esa línea sinuosa y de ese color plano nacería enseguida el cartel moderno del Art Nouveau.",
        en: "Claude Monet collected over two hundred prints, Edgar Degas borrowed their diagonal framing, and Vincent van Gogh dreamed of seeing Provence through Japanese eyes. From that sinuous contour and flat colour, the modern posters of Art Nouveau were born.",
      },
    ] as Bi[],
  },

  next: {
    title: {
      es: "Después del papel, la <em>línea viva</em>.",
      en: "After the paper, the <em>living line</em>.",
    } as Bi,
    text: {
      es: "La quinta y última parada de esta ruta sigue la huella japonesa en la Europa de 1900: carteles, vitrales y fachadas donde la naturaleza vuelve a ser ornamento.",
      en: "The fifth and final stop of this route follows the Japanese trail into 1900 Europe: posters, glass and facades where nature becomes ornament again.",
    } as Bi,
    stopLabel: { es: "Parada V · Ruta 4 · En preparación", en: "Stop V · Route 4 · In preparation" } as Bi,
    stopOpen: { es: "Parada V · Ruta 4", en: "Stop V · Route 4" } as Bi,
  },

  ticket: {
    title: { es: "Tu boleto de <em>esta sala</em>.", en: "Your ticket for <em>this room</em>." } as Bi,
    text: {
      es: "Cuarta parada de la Ruta 4 completada. Te llevas el registro del taller de Edo: papel washi, tinta sumi y azul de Prusia.",
      en: "Fourth stop of Route 4 complete. You take home the stamp of the Edo workshop: washi paper, sumi ink and Prussian blue.",
    } as Bi,
    kicker: { es: "Ruta 4 · Parada IV", en: "Route 4 · Stop IV" } as Bi,
    line: {
      es: "Un arte que cabe en una hoja de papel y cruzó dos océanos.",
      en: "An art that fits on a sheet of paper and crossed two oceans.",
    } as Bi,
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" } as Bi,
  },
};
