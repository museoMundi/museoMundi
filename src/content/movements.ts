import type { Locale } from "@/i18n/config";

/**
 * Catálogo de movimientos, en orden cronológico.
 * "open" = ya tiene cápsula y piel de época; "soon" = está en el índice pero aún no se puede visitar.
 * Para abrir un movimiento nuevo: cambia su status, dale un theme (tokens en styles/tokens.css) y su contenido.
 */

export type Epoch = "rupestre" | "mesopotamia" | "egipto" | "olmecamaya" | "grecia" | "roma" | "bizantino" | "islamico" | "romanico" | "gotico" | "renacimiento" | "manierismo" | "barroco" | "ukiyoe" | "rococo" | "neoclasicismo" | "romanticismo" | "realismo" | "impresionismo" | "simbolismo" | "postimpresionismo" | "artnouveau" | "fauvismo" | "expresionismo" | "cubismo" | "futurismo" | "dada" | "surrealismo" | "bauhaus";
export type EraId = "prehistoria" | "antiguedad" | "medieval" | "moderna" | "xix" | "xx";
type L = Record<Locale, string>;

export type Movement = {
  id: string;
  slug: L;
  name: L;
  dates: L;
  /** Año de inicio aproximado, para ordenar (negativo = antes de Cristo). */
  start: number;
  era: EraId;
  line: L;
  /** Obra de dominio público (slug de content/works.source.json). */
  work?: string;
  status: "open" | "soon";
  theme?: Epoch;
  lab?: L;
};

/** Cada época abre con un "umbral": un detalle ancho de una obra suya (door) y su encuadre (focus). */
export const eras: { id: EraId; name: L; dates: L; door: string; focus: string }[] = [
  { id: "prehistoria", name: { es: "Prehistoria", en: "Prehistory" }, dates: { es: "hasta c. 3000 a. C.", en: "until c. 3000 BC" }, door: "cueva-manos", focus: "40% 55%" },
  { id: "antiguedad", name: { es: "Antigüedad", en: "Antiquity" }, dates: { es: "c. 3000 a. C. – 476", en: "c. 3000 BC – 476" }, door: "boscoreale", focus: "50% 45%" },
  { id: "medieval", name: { es: "Edad Media", en: "Middle Ages" }, dates: { es: "476 – c. 1400", en: "476 – c. 1400" }, door: "pedret", focus: "50% 35%" },
  { id: "moderna", name: { es: "Edad Moderna", en: "Early modern" }, dates: { es: "s. XV – XVIII", en: "15th – 18th c." }, door: "bruegel-segadores", focus: "50% 60%" },
  { id: "xix", name: { es: "Siglo XIX", en: "19th century" }, dates: { es: "c. 1760 – 1910", en: "c. 1760 – 1910" }, door: "turner-barcas", focus: "45% 45%" },
  { id: "xx", name: { es: "Siglo XX", en: "20th century" }, dates: { es: "1905 – 1945", en: "1905 – 1945" }, door: "marc-molino", focus: "50% 50%" },
];

const m = (x: Movement) => x;

export const movements: Movement[] = [
  m({ id: "rupestre", era: "prehistoria", start: -40000, status: "open", theme: "rupestre", work: "cueva-manos-pared",
    slug: { es: "arte-rupestre", en: "cave-art" }, name: { es: "Arte rupestre", en: "Cave art" },
    dates: { es: "hace +40 000 años", en: "40,000+ years ago" },
    line: { es: "La primera firma: una mano.", en: "The first signature: a hand." },
    lab: { es: "la antorcha", en: "the torch" } }),
  m({ id: "mesopotamia", era: "antiguedad", start: -3500, status: "open", theme: "mesopotamia", work: "meso-lamassu",
    slug: { es: "mesopotamia", en: "mesopotamia" }, name: { es: "Mesopotamia", en: "Mesopotamia" },
    dates: { es: "c. 3500 – 539 a. C.", en: "c. 3500 – 539 BC" },
    line: { es: "Aquí empezó la escritura, y la imagen aprendió a repetirse.", en: "Writing began here, and images learned to repeat." },
    lab: { es: "el sello cilíndrico", en: "the cylinder seal" } }),
  m({ id: "egipto", era: "antiguedad", start: -3100, status: "open", theme: "egipto", work: "hatshepsut",
    slug: { es: "antiguo-egipto", en: "ancient-egypt" }, name: { es: "Antiguo Egipto", en: "Ancient Egypt" },
    dates: { es: "c. 3100 – 30 a. C.", en: "c. 3100 – 30 BC" },
    line: { es: "Arte para la eternidad: reglas que duran tres mil años.", en: "Art for eternity: rules that last three thousand years." } ,
    lab: { es: "el canon", en: "the canon" } }),
  m({ id: "olmecamaya", era: "antiguedad", start: -1500, status: "open", theme: "olmecamaya", work: "olmeca-rostro",
    slug: { es: "olmeca-y-maya", en: "olmec-and-maya" }, name: { es: "Olmeca y maya", en: "Olmec & Maya" },
    dates: { es: "c. 1500 a. C. – 900", en: "c. 1500 BC – 900" },
    line: { es: "Piedra verde, glifos y vasos que se leen girándolos en las manos.", en: "Greenstone, glyphs and vessels meant to be read by turning them in your hands." },
    lab: { es: "el vaso desplegado", en: "the unrolled vase" } }),
  m({ id: "grecia", era: "antiguedad", start: -800, status: "open", theme: "grecia", work: "kouros",
    slug: { es: "grecia-clasica", en: "classical-greece" }, name: { es: "Grecia clásica", en: "Classical Greece" },
    dates: { es: "c. 800 – 31 a. C.", en: "c. 800 – 31 BC" },
    line: { es: "El cuerpo humano como medida de todo.", en: "The human body as the measure of all things." },
    lab: { es: "contrapposto", en: "contrapposto" } }),
  m({ id: "roma", era: "antiguedad", start: -500, status: "open", theme: "roma", work: "boscoreale-cubiculo",
    slug: { es: "roma", en: "ancient-rome" }, name: { es: "Roma", en: "Ancient Rome" },
    dates: { es: "c. 500 a. C. – 476", en: "c. 500 BC – 476" },
    line: { es: "Paredes pintadas que parecen ventanas, quince siglos antes de la perspectiva.", en: "Painted walls that look like windows, fifteen centuries before perspective." },
    lab: { es: "el mosaico", en: "the mosaic" } }),
  m({ id: "bizantino", era: "medieval", start: 330, status: "open", theme: "bizantino", work: "icono-hodegetria",
    slug: { es: "bizantino", en: "byzantine" }, name: { es: "Arte bizantino", en: "Byzantine art" },
    dates: { es: "330 – 1453", en: "330 – 1453" },
    line: { es: "Fondo de oro: en el cielo no hay sombras.", en: "Gold backgrounds: there are no shadows in heaven." },
    lab: { es: "el fondo de oro", en: "the gold ground" } }),
  m({ id: "islamico", era: "medieval", start: 650, status: "open", theme: "islamico", work: "islam-mihrab",
    slug: { es: "arte-islamico", en: "islamic-art" }, name: { es: "Arte islámico", en: "Islamic art" },
    dates: { es: "s. VII – XVII", en: "7th – 17th c." },
    line: { es: "Caligrafía, geometría y jardines eternos: el orden del universo hecho belleza.", en: "Calligraphy, geometry and eternal gardens: the order of the universe made visible." },
    lab: { es: "la geometría", en: "geometry" } }),
  m({ id: "romanico", era: "medieval", start: 1000, status: "open", theme: "romanico", work: "taull-pantocrator",
    slug: { es: "romanico", en: "romanesque" }, name: { es: "Románico", en: "Romanesque" },
    dates: { es: "c. 1000 – 1200", en: "c. 1000 – 1200" },
    line: { es: "Iglesias de piedra que enseñan con imágenes.", en: "Stone churches that teach with pictures." },
    lab: { es: "el muro narrativo", en: "the storytelling wall" } }),
  m({ id: "gotico", era: "medieval", start: 1140, status: "open", theme: "gotico", work: "rosa-chartres",
    slug: { es: "gotico", en: "gothic" }, name: { es: "Gótico", en: "Gothic" },
    dates: { es: "c. 1140 – 1400", en: "c. 1140 – 1400" },
    line: { es: "Los muros se abren y entra la luz.", en: "Walls open up and light comes in." },
    lab: { es: "la vidriera", en: "the stained glass" } }),
  m({ id: "renacimiento", era: "moderna", start: 1400, status: "open", theme: "renacimiento", work: "carnevale-nacimiento",
    slug: { es: "renacimiento", en: "renaissance" }, name: { es: "Renacimiento", en: "Renaissance" },
    dates: { es: "c. 1400 – 1600", en: "c. 1400 – 1600" },
    line: { es: "La perspectiva convierte el muro en una ventana.", en: "Perspective turns the wall into a window." },
    lab: { es: "líneas de fuga", en: "vanishing lines" } }),
  m({ id: "manierismo", era: "moderna", start: 1520, status: "open", theme: "manierismo", work: "bronzino-joven",
    slug: { es: "manierismo", en: "mannerism" }, name: { es: "Manierismo", en: "Mannerism" },
    dates: { es: "c. 1520 – 1600", en: "c. 1520 – 1600" },
    line: { es: "Cuando la perfección se vuelve elegancia extraña.", en: "When perfection turns into strange elegance." },
    lab: { es: "el canon elástico", en: "the elastic canon" } }),
  m({ id: "barroco", era: "moderna", start: 1600, status: "open", theme: "barroco", work: "la-tour-magdalena",
    slug: { es: "barroco", en: "baroque" }, name: { es: "Barroco", en: "Baroque" },
    dates: { es: "c. 1600 – 1750", en: "c. 1600 – 1750" },
    line: { es: "La luz nace de la oscuridad, y emociona.", en: "Light is born from darkness, and it moves you." },
    lab: { es: "la vela", en: "the candle" } }),
  m({ id: "ukiyoe", era: "moderna", start: 1660, status: "open", theme: "ukiyoe", work: "hokusai-ola",
    slug: { es: "ukiyo-e", en: "ukiyo-e" }, name: { es: "Ukiyo-e", en: "Ukiyo-e" },
    dates: { es: "c. 1660 – 1900", en: "c. 1660 – 1900" },
    line: { es: "Estampas japonesas del mundo flotante que cambiaron la pintura europea.", en: "Japanese prints of the floating world that changed European painting." },
    lab: { es: "las planchas de madera", en: "the woodblocks" } }),
  m({ id: "rococo", era: "moderna", start: 1720, status: "open", theme: "rococo", work: "fragonard-carta",
    slug: { es: "rococo", en: "rococo" }, name: { es: "Rococó", en: "Rococo" },
    dates: { es: "c. 1720 – 1780", en: "c. 1720 – 1780" },
    line: { es: "Ligereza, juego y colores de pastel.", en: "Lightness, play and pastel colours." },
    lab: { es: "la paleta pastel", en: "the pastel palette" } }),
  m({ id: "neoclasicismo", era: "xix", start: 1760, status: "open", theme: "neoclasicismo", work: "david-socrates",
    slug: { es: "neoclasicismo", en: "neoclassicism" }, name: { es: "Neoclasicismo", en: "Neoclassicism" },
    dates: { es: "c. 1760 – 1830", en: "c. 1760 – 1830" },
    line: { es: "Vuelta a Grecia y Roma: orden, virtud y línea.", en: "Back to Greece and Rome: order, virtue and line." },
    lab: { es: "el dibujo", en: "the drawing" } }),
  m({ id: "romanticismo", era: "xix", start: 1790, status: "open", theme: "romanticismo", work: "friedrich-luna",
    slug: { es: "romanticismo", en: "romanticism" }, name: { es: "Romanticismo", en: "Romanticism" },
    dates: { es: "c. 1790 – 1850", en: "c. 1790 – 1850" },
    line: { es: "Manda la emoción: tormentas, ruinas y lo sublime.", en: "Emotion rules: storms, ruins and the sublime." },
    lab: { es: "lo sublime", en: "the sublime" } }),
  m({ id: "realismo", era: "xix", start: 1840, status: "open", theme: "realismo", work: "daumier-vagon",
    slug: { es: "realismo", en: "realism" }, name: { es: "Realismo", en: "Realism" },
    dates: { es: "c. 1840 – 1880", en: "c. 1840 – 1880" },
    line: { es: "Pintar lo que se ve, sin idealizar.", en: "Painting what you see, without idealising it." },
    lab: { es: "el encuadre", en: "the framing" } }),
  m({ id: "impresionismo", era: "xix", start: 1860, status: "open", theme: "impresionismo", work: "monet-almiares",
    slug: { es: "impresionismo", en: "impressionism" }, name: { es: "Impresionismo", en: "Impressionism" },
    dates: { es: "1860 – 1890", en: "1860 – 1890" },
    line: { es: "Salir del taller para pintar un instante.", en: "Leaving the studio to paint a moment." },
    lab: { es: "la lupa", en: "the magnifier" } }),
  m({ id: "simbolismo", era: "xix", start: 1880, status: "open", theme: "simbolismo", work: "bocklin-isla",
    slug: { es: "simbolismo", en: "symbolism" }, name: { es: "Simbolismo", en: "Symbolism" },
    dates: { es: "c. 1880 – 1910", en: "c. 1880 – 1910" },
    line: { es: "Pintar sueños, mitos y lo que no se ve.", en: "Painting dreams, myths and the unseen." },
    lab: { es: "los símbolos", en: "the symbols" } }),
  m({ id: "postimpresionismo", era: "xix", start: 1886, status: "open", theme: "postimpresionismo", work: "van-gogh-trigal",
    slug: { es: "postimpresionismo", en: "post-impressionism" }, name: { es: "Post-Impresionismo", en: "Post-Impressionism" },
    dates: { es: "1886 – 1905", en: "1886 – 1905" },
    line: { es: "El color ya no copia: expresa.", en: "Colour no longer copies: it expresses." },
    lab: { es: "complementarios", en: "complementaries" } }),
  m({ id: "artnouveau", era: "xix", start: 1890, status: "open", theme: "artnouveau", work: "mucha-zodiaco",
    slug: { es: "art-nouveau", en: "art-nouveau" }, name: { es: "Art Nouveau y Modernismo", en: "Art Nouveau" },
    dates: { es: "c. 1890 – 1910", en: "c. 1890 – 1910" },
    line: { es: "Las curvas de la naturaleza en carteles, joyas y edificios.", en: "Nature’s curves in posters, jewellery and buildings." },
    lab: { es: "la línea látigo", en: "the whiplash line" } }),
  m({ id: "fauvismo", era: "xx", start: 1905, status: "open", theme: "fauvismo", work: "matisse-ventana",
    slug: { es: "fauvismo", en: "fauvism" }, name: { es: "Fauvismo", en: "Fauvism" },
    dates: { es: "1905 – 1908", en: "1905 – 1908" },
    line: { es: "El color, salvaje y sin pedir permiso.", en: "Colour gone wild, without asking permission." },
    lab: { es: "el tubo sin mezclar", en: "straight from the tube" } }),
  m({ id: "expresionismo", era: "xx", start: 1905, status: "open", theme: "expresionismo", work: "marc-molino",
    slug: { es: "expresionismo", en: "expressionism" }, name: { es: "Expresionismo", en: "Expressionism" },
    dates: { es: "c. 1905 – 1930", en: "c. 1905 – 1930" },
    line: { es: "Deformar el mundo para sentirlo.", en: "Distorting the world to feel it." },
    lab: { es: "la mirada que deforma", en: "the eye that distorts" } }),
  m({ id: "cubismo", era: "xx", start: 1907, status: "open", theme: "cubismo", work: "gris-picasso",
    slug: { es: "cubismo", en: "cubism" }, name: { es: "Cubismo", en: "Cubism" },
    dates: { es: "1907 – c. 1925", en: "1907 – c. 1925" },
    line: { es: "Ver un objeto desde todos los lados a la vez.", en: "Seeing an object from every side at once." },
    lab: { es: "los planos simultáneos", en: "simultaneous planes" } }),
  m({ id: "futurismo", era: "xx", start: 1909, status: "open", theme: "futurismo", work: "boccioni-ciclista",
    slug: { es: "futurismo", en: "futurism" }, name: { es: "Futurismo", en: "Futurism" },
    dates: { es: "1909 – 1916", en: "1909 – 1916" },
    line: { es: "Velocidad, máquinas y ruido.", en: "Speed, machines and noise." },
    lab: { es: "el rastro del movimiento", en: "the trail of motion" } }),
  m({ id: "bauhaus", era: "xx", start: 1910, status: "open", theme: "bauhaus", work: "kandinsky-improvisacion-30",
    slug: { es: "abstraccion-bauhaus", en: "abstraction-bauhaus" }, name: { es: "Abstracción y Bauhaus", en: "Abstraction & Bauhaus" },
    dates: { es: "1910 – 1933", en: "1910 – 1933" },
    line: { es: "Forma, color y nada más.", en: "Form, colour and nothing else." },
    lab: { es: "la retícula", en: "the grid" } }),
  m({ id: "dada", era: "xx", start: 1916, status: "open", theme: "dada", work: "doesburg-dada",
    slug: { es: "dada", en: "dada" }, name: { es: "Dadá", en: "Dada" },
    dates: { es: "1916 – 1924", en: "1916 – 1924" },
    line: { es: "Contra todo, incluso contra el arte.", en: "Against everything, even art." },
    lab: { es: "el sombrero de Tzara", en: "Tzara’s hat" } }),
  m({ id: "surrealismo", era: "xx", start: 1924, status: "open", theme: "surrealismo", work: "klee-magia",
    slug: { es: "surrealismo", en: "surrealism" }, name: { es: "Surrealismo", en: "Surrealism" },
    dates: { es: "1924 – c. 1945", en: "1924 – c. 1945" },
    line: { es: "El sueño y el inconsciente, pintados.", en: "Dreams and the unconscious, painted." },
    lab: { es: "el cadáver exquisito", en: "exquisite corpse" } }),
].sort((a, b) => a.start - b.start);

export const movementByTheme = (theme: string) => movements.find((x) => x.theme === theme);
export const movementBySlug = (lang: Locale, slug: string) => movements.find((x) => x.slug[lang] === slug);
