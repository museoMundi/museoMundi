import type { Locale } from "@/i18n/config";

type Bi = Record<Locale, string>;

/** Sala del Cubismo — Tercera parada de la Ruta 5 (Las vanguardias del siglo XX). */
export const cubismo = {
  readingMinutes: 5,
  hero: {
    work: "gris-picasso",
    back: { es: "Todas las salas", en: "All rooms" } as Bi,
    reading: { es: "min de lectura", en: "min read" } as Bi,
    line: {
      es: "Romper el punto de vista único para mirar un rostro, una guitarra o una mesa desde todos los lados a la vez.",
      en: "Breaking the single viewpoint to see a face, a guitar or a table from every side at once.",
    } as Bi,
  },

  before: {
    work: "cezanne-manzanas",
    title: {
      es: "El fin de la <em>ventana</em> de un solo ojo.",
      en: "The end of the <em>one-eyed</em> window.",
    } as Bi,
    paragraphs: [
      {
        es: "Durante cinco siglos —desde el Renacimiento— pintar significaba quedarse quieto en un solo sitio y dibujar lo que veía un ojo inmóvil. Pero en 1907, leyendo las cartas de Paul Cézanne («tratar la naturaleza según el cilindro, la esfera y el cono») y mirando máscaras africanas en París, Pablo Picasso y Georges Braque hicieron la pregunta más radical del siglo XX: ¿por qué no pintar también lo que sabes que está detrás?",
        en: "For five centuries —since the Renaissance— painting meant standing still in one spot and drawing what a single motionless eye saw. Yet in 1907, reading Paul Cézanne’s advice (“treat nature by means of the cylinder, the sphere and the cone”) and studying African masks in Paris, Pablo Picasso and Georges Braque asked the twentieth century’s most radical question: why not also paint what you know is around the back?",
      },
      {
        es: "Cuando el crítico Louis Vauxcelles —el mismo que bautizó a los fauvistas— vio los paisajes geométricos de Braque en 1908, habló con burla de «pequeños cubos». Así nació el Cubismo: no una forma de pintar mal, sino una nueva manera de pensar el espacio.",
        en: "When critic Louis Vauxcelles —the very same man who named the Fauves— saw Braque’s geometric landscapes in 1908, he scoffed at their “little cubes.” Cubism was born: not a way of drawing poorly, but a brand-new way of thinking about space.",
      },
    ] as Bi[],
  },

  cafe: {
    work: "gris-cafe",
    zoomFocus: "50% 40%",
    title: {
      es: "Un café desmontado en <em>planos</em>.",
      en: "A café taken apart into <em>planes</em>.",
    } as Bi,
    paragraphs: [
      {
        es: "En Hombre en un café (1912), Juan Gris —el tercer gran pilar del cubismo junto a Picasso y Braque— divide al parroquiano, su bombín, el periódico y la copa en franjas oblicuas que se cruzan como espejos ligeramente girados.",
        en: "In Man in a Café (1912), Juan Gris —Cubism’s third great pillar alongside Picasso and Braque— slices the patron, his bowler hat, newspaper and glass into tilted bands that intersect like slightly angled mirrors.",
      },
      {
        es: "No hay una sola fuente de luz ni un solo horizonte: ves la mesa desde arriba, la copa de perfil y el rostro de frente al mismo tiempo. El cuadro ya no imita una fotografía; reconstruye el tiempo que tardas en rodear un objeto.",
        en: "There is no single light source and no single horizon: you see the tabletop from above, the glass in profile and the face straight on all at once. The canvas no longer imitates a photograph; it reconstructs the time it takes to walk around an object.",
      },
    ] as Bi[],
  },

  facets: {
    work: "gris-picasso",
    title: {
      es: "Retratar en <em>facetas</em>.",
      en: "A portrait in <em>facets</em>.",
    } as Bi,
    intro: {
      es: "En 1912, Juan Gris pintó este homenaje a su maestro y vecino en Montmartre: Retrato de Pablo Picasso. Baja para leer las tres claves del cubismo analítico.",
      en: "In 1912, Juan Gris painted this tribute to his mentor and Montmartre neighbour: Portrait of Pablo Picasso. Scroll to read the three keys of Analytical Cubism.",
    } as Bi,
    steps: [
      {
        title: { es: "Paleta sobria para pensar mejor", en: "A sober palette to think clearly" } as Bi,
        text: {
          es: "Al contrario que los fauvistas, los cubistas apagan el color a grises, ocres, azul pizarra y carbón. Así el ojo no se distrae con el brillo y puede concentrarse en la arquitectura de los planos.",
          en: "Unlike the Fauves, Cubists mute colour to greys, ochres, slate blue and charcoal. Free from bright distractions, the eye focuses entirely on the architecture of planes.",
        } as Bi,
      },
      {
        title: { es: "Luz que nace en cada arista", en: "Light born on every edge" } as Bi,
        text: {
          es: "Cada faceta tiene su propio degradado de claro a oscuro, como si cada fragmento del rostro recibiera una luz distinta. El volumen se pliega sobre la tela plana sin hundirse en un fondo falso.",
          en: "Each facet carries its own light-to-dark gradient, as if every fragment of the face caught a different beam. Volume folds across the flat canvas without sinking into an illusionistic background.",
        } as Bi,
      },
      {
        title: { es: "Pistas del mundo real", en: "Clues from the real world" } as Bi,
        text: {
          es: "Aunque el retrato parezca un cristal roto, siempre quedan anclas reconocibles: los ojos oscuros de Picasso, el cuello de la chaqueta y la paleta de pintor abajo a la derecha.",
          en: "Even though the portrait reads like faceted crystal, recognizable anchors remain: Picasso’s dark eyes, the jacket collar and the painter’s palette at lower right.",
        } as Bi,
      },
    ],
  },

  masters: {
    title: {
      es: "Del análisis al <em>collage</em>.",
      en: "From analysis to <em>collage</em>.",
    } as Bi,
    intro: {
      es: "Tras fragmentar la realidad hasta casi volverla irreconocible (cubismo analítico), el movimiento dio un giro: pegar fragmentos del mundo real, recuperar el color y viajar por toda Europa.",
      en: "After breaking reality down to the brink of abstraction (Analytical Cubism), the movement pivoted: pasting real-world fragments, welcoming colour back and travelling across Europe.",
    } as Bi,
    items: [
      {
        work: "gris-cafe",
        text: {
          es: "Juan Gris (1912): retícula diagonal milimétrica que ordena la figura, el traje y la mesa de café en planos transparentes.",
          en: "Juan Gris (1912): a razor-sharp diagonal grid ordering figure, suit and café table into transparent planes.",
        } as Bi,
      },
      {
        work: "gris-violin",
        text: {
          es: "Cubismo sintético (1913): regresan el color vivo, las vetas de madera pintadas y las letras impresas; el cuadro se construye por capas como un collage.",
          en: "Synthetic Cubism (1913): vivid colour, painted woodgrain and printed letters return; the canvas is assembled in layers like a collage.",
        } as Bi,
      },
      {
        work: "popova-filosofo",
        text: {
          es: "Liubov Popova (Moscú, 1915): el cubismo cruza Europa hasta Rusia, donde sus planos se vuelven pesados, escultóricos y casi arquitectónicos.",
          en: "Lyubov Popova (Moscow, 1915): Cubism crosses Europe to Russia, where its planes turn heavy, sculptural and architectural.",
        } as Bi,
      },
      {
        work: "fresnaye-aire",
        text: {
          es: "Roger de La Fresnaye (1913): geometría luminosa al aire libre que celebra los primeros vuelos en globo y aeroplano del siglo XX.",
          en: "Roger de La Fresnaye (1913): sunlit outdoor geometry celebrating the twentieth century’s first balloon and airplane flights.",
        } as Bi,
      },
    ],
  },

  lab: {
    picassoWork: "gris-picasso",
    violinWork: "gris-violin",
    title: {
      es: "Ver desde <em>todos los lados</em>.",
      en: "Seeing from <em>every side</em>.",
    } as Bi,
    intro: {
      es: "Desmonta la obra en facetas desplazadas para simular múltiples puntos de vista simultáneos, apaga el color hacia la grisalla del cubismo analítico y activa las líneas de construcción y el papel pegado del cubismo sintético.",
      en: "Break the painting into shifted facets to simulate multiple simultaneous viewpoints, mute colour toward the grisaille of Analytical Cubism, and toggle construction lines and pasted-paper planes from Synthetic Cubism.",
    } as Bi,
    labTitle: { es: "Los planos simultáneos", en: "Simultaneous planes" } as Bi,
    label: {
      es: "Laboratorio cubista: facetado en planos simultáneos, grisalla analítica y collage sintético",
      en: "Cubist lab: simultaneous facet splitting, analytical grisaille and synthetic collage",
    } as Bi,
    hint: {
      es: "Aumenta el facetado · ajusta la paleta analítica · activa el collage",
      en: "Increase faceting · adjust analytical palette · toggle collage",
    } as Bi,
    facetLabel: { es: "Facetado simultáneo", en: "Simultaneous faceting" } as Bi,
    facetOne: { es: "Un punto de vista", en: "One viewpoint" } as Bi,
    facetMany: { es: "Múltiples planos", en: "Multiple planes" } as Bi,
    grisailleLabel: { es: "Paleta analítica (grisalla)", en: "Analytical palette (grisaille)" } as Bi,
    collageLabel: { es: "Líneas y papier collé", en: "Grid & papier collé" } as Bi,
    workSwitch: {
      picasso: { es: "Gris · Picasso", en: "Gris · Picasso" } as Bi,
      violin: { es: "Gris · Violín", en: "Gris · Violin" } as Bi,
    },
  },

  legacy: {
    work: "popova-filosofo",
    title: {
      es: "La geometría que <em>cambió</em> todo.",
      en: "The geometry that <em>changed</em> everything.",
    } as Bi,
    paragraphs: [
      {
        es: "Al inventar el collage (papier collé) —pegar recortes de periódico, hule o papel tapiz directamente sobre el lienzo—, el Cubismo demostró que una obra de arte ya no tenía que ser solo pintura al óleo. Abrió el camino al diseño gráfico moderno, la arquitectura racionalista, el arte abstracto y el montaje cinematográfico.",
        en: "By inventing collage (papier collé) —gluing newsprint, oilcloth or wallpaper directly onto canvas— Cubism proved that a work of art no longer had to be oil paint alone. It unlocked modern graphic design, rationalist architecture, abstract art and film montage.",
      },
      {
        es: "Al mismo tiempo, en Italia, un grupo de artistas miró esas mismas facetas cubistas y quiso ponerlas a correr a cien kilómetros por hora: el Futurismo.",
        en: "Meanwhile in Italy, a group of artists looked at those very Cubist facets and wanted to send them racing at a hundred kilometres an hour: Futurism.",
      },
    ] as Bi[],
  },

  next: {
    title: {
      es: "Poner los cubos en <em>movimiento</em>.",
      en: "Putting the cubes in <em>motion</em>.",
    } as Bi,
    text: {
      es: "La cuarta parada de la Ruta 5 viaja a Italia para atrapar la velocidad, las máquinas, el ruido urbano y el vértigo de la vida moderna.",
      en: "The fourth stop of Route 5 travels to Italy to capture speed, machines, urban noise and the rush of modern life.",
    } as Bi,
    stopLabel: { es: "Parada IV · Ruta 5 · En preparación", en: "Stop IV · Route 5 · In preparation" } as Bi,
    stopOpen: { es: "Parada IV · Ruta 5", en: "Stop IV · Route 5" } as Bi,
  },

  ticket: {
    title: { es: "Tu boleto de <em>esta sala</em>.", en: "Your ticket for <em>this room</em>." } as Bi,
    text: {
      es: "Tercera parada de la Ruta 5 completada. Te llevas las aristas de Montmartre: ocre, azul pizarra y la certeza de que ningún objeto tiene una sola cara.",
      en: "Third stop of Route 5 complete. You take home the facets of Montmartre: ochre, slate blue and the certainty that no object has only one face.",
    } as Bi,
    kicker: { es: "Ruta 5 · Parada III", en: "Route 5 · Stop III" } as Bi,
    line: {
      es: "Un cuadro ya no es una ventana: es una arquitectura de planos.",
      en: "A painting is no longer a window: it is an architecture of planes.",
    } as Bi,
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" } as Bi,
  },
};
