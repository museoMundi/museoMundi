import type { Locale } from "@/i18n/config";

type Bi = Record<Locale, string>;

/** Sala del Art Nouveau y Modernismo — Quinta y última parada de la Ruta 4 (Más allá de la ventana). */
export const artnouveau = {
  readingMinutes: 5,
  hero: {
    work: "mucha-zodiaco",
    back: { es: "Todas las salas", en: "All rooms" } as Bi,
    reading: { es: "min de lectura", en: "min read" } as Bi,
    line: {
      es: "Las curvas de la naturaleza saltan del lienzo a los carteles, vitrales, joyas y fachadas.",
      en: "Nature’s curves leap off the canvas into posters, stained glass, jewellery and facades.",
    } as Bi,
  },

  before: {
    work: "hokusai-ola",
    title: {
      es: "Del papel japonés a las <em>calles</em> de 1900.",
      en: "From Japanese paper to the <em>streets</em> of 1900.",
    } as Bi,
    paragraphs: [
      {
        es: "De la estampa ukiyo-e que acabas de dejar atrás, los artistas europeos de finales del siglo XIX aprendieron una lección liberadora: la línea sinuosa y el color plano no necesitan fingir profundidad para ser poderosos. Al cruzar esa lección con la botánica, nació el Art Nouveau en París y Bruselas, el Modernismo en Barcelona, el Jugendstil en Múnich y la Secesión en Viena.",
        en: "From the ukiyo-e prints you just left behind, late nineteenth-century European artists learned a liberating lesson: sinuous line and flat colour need no illusion of depth to feel alive. Fusing that lesson with botany sparked Art Nouveau in Paris and Brussels, Modernisme in Barcelona, Jugendstil in Munich and the Secession in Vienna.",
      },
      {
        es: "Su ambición era total: borrar la frontera entre las «bellas artes» y la vida cotidiana. Un cartel de teatro, una boca de metro en hierro forjado, una lámpara de vidrio o una joya merecían exactamente el mismo cuidado que un cuadro de museo.",
        en: "Its ambition was total: erase the border between “fine art” and everyday life. A theater poster, a cast-iron metro entrance, a leaded-glass lamp or a brooch deserved the exact same craft as a museum painting.",
      },
    ] as Bi[],
  },

  poster: {
    work: "lautrec-divan",
    zoomFocus: "50% 34%",
    title: {
      es: "El bulevar convertido en <em>galería</em>.",
      en: "The boulevard turned into a <em>gallery</em>.",
    } as Bi,
    paragraphs: [
      {
        es: "En 1892, Henri de Toulouse-Lautrec diseñó el cartel del café-concierto Divan Japonais. La litografía en color permitió pegar obras maestras en las paredes de París: siluetas negras recortadas como sombras chinescas, guantes largos y un encuadre atrevido que corta a la cantante Yvette Guilbert en la esquina superior.",
        en: "In 1892, Henri de Toulouse-Lautrec designed the poster for the café-concert Divan Japonais. Colour lithography turned Parisian walls into open-air galleries: bold black silhouettes, long gloves and a daring crop that slices the singer Yvette Guilbert at the top corner.",
      },
      {
        es: "Nada sobra ni se esconde en penumbra académica. El texto y el dibujo forman un solo organismo gráfico, pensado para atrapar la mirada de quien camina rápido por la acera.",
        en: "Nothing is wasted or buried in academic shading. Lettering and image form a single graphic organism, engineered to catch the eye of someone hurrying down the pavement.",
      },
    ] as Bi[],
  },

  line: {
    work: "mucha-zodiaco",
    title: {
      es: "La <em>línea látigo</em>.",
      en: "The <em>whiplash line</em>.",
    } as Bi,
    intro: {
      es: "En el Zodiaco de Alfons Mucha no existe una sola línea recta aburrida. Baja para descubrir las tres reglas de la curva Art Nouveau.",
      en: "In Alphonse Mucha’s Zodiac there is not a single dull straight line. Scroll to uncover the three rules of the Art Nouveau curve.",
    } as Bi,
    steps: [
      {
        title: { es: "El trazo que crece", en: "The line that grows" } as Bi,
        text: {
          es: "Frente a las chimeneas y ángulos rectos de la ciudad industrial, el Art Nouveau inventó el coup de fouet o línea látigo: tallos, cabellos y cintas se enroscan con el impulso orgánico de una planta viva.",
          en: "Against the smokestacks and right angles of the industrial city, Art Nouveau invented the coup de fouet or whiplash line: stems, hair and ribbons coil with the organic tension of a growing plant.",
        } as Bi,
      },
      {
        title: { es: "El halo ornamental", en: "The ornamental halo" } as Bi,
        text: {
          es: "Mucha enmarca el perfil dentro de un disco dorado con los doce signos del zodiaco. Recupera el aura de los mosaicos bizantinos y las vidrieras góticas, pero para un calendario impreso de revista.",
          en: "Mucha frames the profile inside a gilded zodiac disc. It revives the aura of Byzantine mosaics and Gothic stained glass — repurposed for a printed magazine calendar.",
        } as Bi,
      },
      {
        title: { es: "Paleta de joya y pastel", en: "Jewel and pastel palette" } as Bi,
        text: {
          es: "Verde pavo real, oro envejecido, rosa empolvado y ocre suave: los tonos se aplican en campos planos rodeados de un contorno oscuro que unifica el cartel como el plomo de un vitral.",
          en: "Peacock green, antique gold, dusty rose and soft ochre: colours sit in flat planes bound by a dark outline that holds the poster together like the lead of a stained-glass window.",
        } as Bi,
      },
    ],
  },

  masters: {
    title: {
      es: "Un solo estilo para <em>toda la vida</em>.",
      en: "One style for <em>all of life</em>.",
    } as Bi,
    intro: {
      es: "De los cabarets de París a los talleres de vidrio de Nueva York y los salones dorados de Viena: cuatro formas de llevar la curva a cada rincón.",
      en: "From Paris cabarets to New York glass studios and Vienna’s gilded salons: four ways of carrying the curve into every corner.",
    } as Bi,
    items: [
      {
        work: "lautrec-divan",
        text: {
          es: "París (cartel): Toulouse-Lautrec funde la planitud japonesa con el ritmo nocturno de Montmartre en una litografía inolvidable.",
          en: "Paris (poster): Toulouse-Lautrec fuses Japanese flatness with Montmartre nightlife in an unforgettable colour lithograph.",
        } as Bi,
      },
      {
        work: "klimt-mada",
        text: {
          es: "Viena (Secesión): Gustav Klimt transforma el fondo del retrato en un tapiz flotante de flores, espirales y color joya.",
          en: "Vienna (Secession): Gustav Klimt turns the portrait’s backdrop into a floating tapestry of blossoms, spirals and jewel colour.",
        } as Bi,
      },
      {
        work: "tiffany-ventana",
        text: {
          es: "Nueva York (vidrio): Louis Comfort Tiffany deja que las varillas de plomo dibujen tallos y hojas sobre vidrio iridiscente.",
          en: "New York (glass): Louis Comfort Tiffany lets the lead lines draw vines and leaves across iridescent coloured glass.",
        } as Bi,
      },
      {
        work: "lautrec-bruant",
        text: {
          es: "Tipografía urbana: capa negra, bufanda roja y letras monumentales diseñadas para leerse al instante desde la otra acera.",
          en: "Street typography: black cloak, red scarf and monumental lettering built to be read at a glance from across the boulevard.",
        } as Bi,
      },
    ],
  },

  lab: {
    work: "mucha-zodiaco",
    title: {
      es: "Doblar la <em>línea recta</em>.",
      en: "Bending the <em>straight line</em>.",
    } as Bi,
    intro: {
      es: "El secreto del Art Nouveau está en transformar una estructura rígida en un organismo vivo. Ajusta la tensión de la línea látigo, abre el halo dorado y prueba las paletas de París, Viena y Tiffany alrededor del Zodiaco de Mucha.",
      en: "Art Nouveau’s secret is turning a rigid frame into a living organism. Adjust the whiplash curve tension, bloom the golden halo and switch between Paris, Vienna and Tiffany palettes around Mucha’s Zodiac.",
    } as Bi,
    labTitle: { es: "La línea látigo", en: "The whiplash line" } as Bi,
    label: {
      es: "Laboratorio de línea orgánica Art Nouveau: curvatura látigo, halo ornamental y paletas de época",
      en: "Art Nouveau organic line lab: whiplash curvature, ornamental halo and period palettes",
    } as Bi,
    hint: {
      es: "Desliza la curva látigo y el halo · cambia la paleta",
      en: "Slide the whiplash curve and halo · switch palette",
    } as Bi,
    curveLabel: { es: "Curva látigo (coup de fouet)", en: "Whiplash curve (coup de fouet)" } as Bi,
    curveRigid: { es: "Ángulo recto", en: "Right angle" } as Bi,
    curveOrganic: { es: "Botánica", en: "Botanical" } as Bi,
    haloLabel: { es: "Halo ornamental", en: "Ornamental halo" } as Bi,
    palettes: {
      paris: { es: "París · Mucha", en: "Paris · Mucha" } as Bi,
      vienna: { es: "Viena · Secesión", en: "Vienna · Secession" } as Bi,
      tiffany: { es: "Tiffany · Vidrio", en: "Tiffany · Glass" } as Bi,
    },
  },

  legacy: {
    work: "tiffany-ventana",
    title: {
      es: "De la curva orgánica al <em>ángulo recto</em>.",
      en: "From organic curve to <em>right angle</em>.",
    } as Bi,
    paragraphs: [
      {
        es: "El Art Nouveau ardió con intensidad y apenas duró veinte años. Sus fachadas talladas, hierros forjados y vitrales artesanales eran demasiado costosos para la producción en masa, y la generación siguiente —desde el Cubismo hasta la Bauhaus— reaccionó limpiando todo ornamento en nombre de la geometría pura.",
        en: "Art Nouveau burned brightly and lasted barely twenty years. Its carved facades, forged ironwork and leaded glass were too costly for mass production, and the next generation —from Cubism to the Bauhaus— reacted by stripping ornament away in the name of pure geometry.",
      },
      {
        es: "Sin embargo, su conquista nunca desapareció. Cada vez que un cartel funde tipografía e ilustración, cada vez que un objeto cotidiano se diseña para emocionar y no solo para funcionar, sigue latiendo el sueño de 1900.",
        en: "Yet its breakthrough never vanished. Every time a poster fuses typography and illustration, every time an everyday object is designed to move you rather than merely work, the dream of 1900 is still alive.",
      },
    ] as Bi[],
  },

  next: {
    title: {
      es: "Cuarta ruta <em>completa</em>.",
      en: "Fourth route <em>complete</em>.",
    } as Bi,
    text: {
      es: "Has recorrido cinco formas de mirar más allá de la ventana renacentista: del oro bizantino a la piedra románica, la espiral manierista, el papel japonés y la línea viva del Art Nouveau. Vuelve al mapa para ver tus cuatro rutas completas.",
      en: "You have travelled five ways of seeing beyond the Renaissance window: from Byzantine gold to Romanesque stone, Mannerist spirals, Japanese paper and Art Nouveau’s living line. Return to the map to see all four completed routes.",
    } as Bi,
    stopLabel: { es: "Ruta 4 · Completa (5 de 5)", en: "Route 4 · Complete (5 of 5)" } as Bi,
    cta: { es: "Volver al recorrido", en: "Back to the journey" } as Bi,
  },

  ticket: {
    title: { es: "Tu boleto de <em>esta sala</em>.", en: "Your ticket for <em>this room</em>." } as Bi,
    text: {
      es: "Quinta y última parada de la Ruta 4 completada. Te llevas el sello del 1900: oro envejecido, verde pavo real y una línea sin ángulos rectos.",
      en: "Fifth and final stop of Route 4 complete. You take home the stamp of 1900: antique gold, peacock green and a line without right angles.",
    } as Bi,
    kicker: { es: "Ruta 4 · Parada V", en: "Route 4 · Stop V" } as Bi,
    line: {
      es: "Cuando la naturaleza vuelve a dibujar las paredes de la ciudad.",
      en: "When nature draws the walls of the city again.",
    } as Bi,
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" } as Bi,
  },
};
