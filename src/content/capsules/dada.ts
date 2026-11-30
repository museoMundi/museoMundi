import type { Locale } from "@/i18n/config";

type Bi = Record<Locale, string>;

/** Sala de Dadá — Quinta parada de la Ruta 5 (Las vanguardias del siglo XX). */
export const dada = {
  readingMinutes: 5,
  hero: {
    work: "doesburg-dada",
    back: { es: "Todas las salas", en: "All rooms" } as Bi,
    reading: { es: "min de lectura", en: "min read" } as Bi,
    line: {
      es: "Contra la guerra, contra la lógica y hasta contra el arte mismo: humor feroz, azar y objetos encontrados.",
      en: "Against war, against logic and even against art itself: fierce humour, chance and found objects.",
    } as Bi,
  },

  before: {
    work: "boccioni-ciclista",
    title: {
      es: "Cuando la razón <em>perdió</em> la razón.",
      en: "When reason <em>lost</em> its mind.",
    } as Bi,
    paragraphs: [
      {
        es: "En febrero de 1916, mientras Europa ardía en las trincheras de la Primera Guerra Mundial, un grupo de poetas, bailarines y artistas refugiados en la neutral Zúrich abrió un pequeño local: el Cabaret Voltaire. Si la «razón», el progreso y las máquinas que celebraba el Futurismo habían conducido a una carnicería industrial, la única respuesta honesta era el absurdo.",
        en: "In February 1916, while Europe burned in the trenches of World War I, a band of refugee poets, dancers and artists in neutral Zurich opened a tiny venue: the Cabaret Voltaire. If the “reason,” progress and machines celebrated by Futurism had led to industrial slaughter, the only honest reply was absurdity.",
      },
      {
        es: "Cuenta la leyenda que eligieron el nombre metiendo un cuchillo al azar en un diccionario francés: cayó en «dada» (caballito de madera en lenguaje infantil). Dadá no era un estilo visual: era un sabotaje alegre contra toda solemnidad.",
        en: "Legend says they chose the name by plunging a knife at random into a French dictionary: it landed on “dada” (a child’s hobbyhorse). Dada was not a visual style — it was a joyful sabotage of all solemnity.",
      },
    ] as Bi[],
  },

  fountain: {
    work: "duchamp-fuente",
    zoomFocus: "50% 50%",
    title: {
      es: "Un urinario que <em>cambió</em> el arte.",
      en: "A urinal that <em>changed</em> art.",
    } as Bi,
    paragraphs: [
      {
        es: "En abril de 1917, Marcel Duchamp compró un urinario de porcelana en una ferretería de Nueva York, lo puso boca abajo, lo firmó «R. Mutt 1917» y lo envió a una exposición que prometía aceptar cualquier obra. El comité lo rechazó de inmediato, pero Alfred Stieglitz lo fotografió antes de que el original se perdiera.",
        en: "In April 1917, Marcel Duchamp bought a porcelain urinal from a New York plumbing store, turned it upside down, signed it “R. Mutt 1917,” and submitted it to an exhibition that promised to accept any work. The committee rejected it at once, yet Alfred Stieglitz photographed it before the original vanished.",
      },
      {
        es: "Con aquel «readymade», Duchamp planteó una pregunta que todavía resuena en cada museo contemporáneo: ¿es arte lo que está hecho con gran destreza manual, o lo que un artista elige y nos obliga a mirar de otro modo?",
        en: "With that “readymade,” Duchamp asked a question that still echoes through every contemporary museum: is art defined by manual skill, or by the artist’s choice that forces us to look differently?",
      },
    ] as Bi[],
  },

  poster: {
    work: "doesburg-dada",
    title: {
      es: "Tipografía <em>en rebelión</em>.",
      en: "Typography <em>in rebellion</em>.",
    } as Bi,
    intro: {
      es: "Este cartel de 1922 —creado por Theo van Doesburg y Kurt Schwitters para una velada dadá— dinamita todas las reglas del diseño clásico. Baja para leer sus tres armas.",
      en: "This 1922 poster —designed by Theo van Doesburg and Kurt Schwitters for a Dada evening— blows up every rule of classical layout. Scroll to read its three weapons.",
    } as Bi,
    steps: [
      {
        title: { es: "Palabras que gritan en diagonal", en: "Words shouting diagonally" } as Bi,
        text: {
          es: "La palabra DADA cruza el cartel en rojo gigante mientras las frases negras saltan en horizontal y vertical. El diseño gráfico moderno nació aquí: la página ya no se lee en silencio, suena como un megáfono.",
          en: "The word DADA slashes across the sheet in giant red while black lines jump horizontally and vertically. Modern graphic design was born here: the page no longer whispers — it blasts like a megaphone.",
        } as Bi,
      },
      {
        title: { es: "El azar como herramienta", en: "Chance as a tool" } as Bi,
        text: {
          es: "Los dadaístas dejaban caer trozos de papel al suelo y los pegaban donde caían, o sacaban palabras recortadas de un sombrero. Soltar el control era la forma de escapar de las costumbres viejas.",
          en: "Dadaists dropped torn paper scraps onto the floor and glued them wherever they landed, or drew cut-up words from a hat. Surrendering control was the way to escape stale habits.",
        } as Bi,
      },
      {
        title: { es: "Arte hecho de descartes", en: "Art made from scraps" } as Bi,
        text: {
          es: "Billetes de tranvía, recortes de periódico, madera rota y botones: Kurt Schwitters llamó Merz a sus collages hechos con basura urbana. Cualquier fragmento de la vida real podía entrar en el cuadro.",
          en: "Tram tickets, newspaper clippings, broken wood and buttons: Kurt Schwitters called his collages made from urban scraps Merz. Any fragment of real life could enter the picture.",
        } as Bi,
      },
    ],
  },

  masters: {
    title: {
      es: "Zúrich, Nueva York y <em>París</em>.",
      en: "Zurich, New York and <em>Paris</em>.",
    } as Bi,
    intro: {
      es: "Sin jefes ni fronteras, Dadá brotó casi a la vez en varios países: marionetas abstractas, máquinas irónicas, readymades y veladas escandalosas.",
      en: "Without leaders or borders, Dada erupted almost simultaneously across countries: abstract puppets, ironic machines, readymades and raucous cabaret nights.",
    } as Bi,
    items: [
      {
        work: "duchamp-fuente",
        text: {
          es: "Marcel Duchamp (Nueva York, 1917): Fuente inaugura el arte conceptual —la idea pesa más que el pincel.",
          en: "Marcel Duchamp (New York, 1917): Fountain launches conceptual art — the idea weighs more than the brush.",
        } as Bi,
      },
      {
        work: "taeuber-cabeza",
        text: {
          es: "Sophie Taeuber-Arp (Zúrich, 1920): bailarina, tejedora y escultora clave del Cabaret Voltaire, convierte objetos y rostros en geometría juguetona.",
          en: "Sophie Taeuber-Arp (Zurich, 1920): dancer, weaver and pivotal Cabaret Voltaire artist, turning objects and faces into playful geometry.",
        } as Bi,
      },
      {
        work: "picabia-udnie",
        text: {
          es: "Francis Picabia (1914): formas mecánicas y danza abstracta que anticipan sus irreverentes «retratos-máquina» de la revista dadá 391.",
          en: "Francis Picabia (1914): mechanical forms and abstract dance foreshadowing his irreverent “machine portraits” in the Dada magazine 391.",
        } as Bi,
      },
      {
        work: "taeuber-tapiz",
        text: {
          es: "Tapiz dadá (1920): Sophie Taeuber-Arp borra la jerarquía entre artesanía textil y vanguardia abstracta.",
          en: "Dada Tapestry (1920): Sophie Taeuber-Arp erases the hierarchy between textile craft and avant-garde abstraction.",
        } as Bi,
      },
    ],
  },

  lab: {
    fountainWork: "duchamp-fuente",
    title: {
      es: "El sombrero de <em>Tristan Tzara</em>.",
      en: "Tristan Tzara’s <em>hat</em>.",
    } as Bi,
    intro: {
      es: "En 1920, Tristan Tzara publicó su receta para hacer un poema dadaísta: recortar palabras de un periódico, meterlas en una bolsa, agitarlas y sacarlas al azar. Agita el sombrero, toca cualquier recorte para girarlo o prueba el interruptor de Readymade.",
      en: "In 1920, Tristan Tzara published his recipe for a Dada poem: cut words from a newspaper, drop them in a bag, shake gently and pull them out at random. Shake the hat, click any clipping to tilt it, or flip the Readymade switch.",
    } as Bi,
    labTitle: { es: "El sombrero de Tzara", en: "Tzara’s hat" } as Bi,
    label: {
      es: "Laboratorio dadá: generador de poemas recortados al azar y prueba de contexto readymade",
      en: "Dada lab: random cut-up newspaper poem generator and readymade context switch",
    } as Bi,
    shakeBtn: { es: "Agitar el sombrero", en: "Shake the hat" } as Bi,
    modeCutup: { es: "Poema recortado", en: "Cut-up poem" } as Bi,
    modeReady: { es: "Prueba Readymade", en: "Readymade test" } as Bi,
    readyToggleOff: { es: "En una ferretería", en: "In a hardware store" } as Bi,
    readyToggleOn: { es: "En un museo · R. Mutt 1917", en: "In a museum · R. Mutt 1917" } as Bi,
    readyNoteOff: {
      es: "Objeto industrial de porcelana blanca. Precio: 6 dólares. Nadie se detiene a mirarlo.",
      en: "Industrial white porcelain fixture. Price: $6. Nobody stops to look twice.",
    } as Bi,
    readyNoteOn: {
      es: "«Fuente», R. Mutt, 1917. Al darle la vuelta, firmarlo y colocarlo sobre una peana, el contexto convierte un objeto común en una pregunta sobre todo el arte.",
      en: "“Fountain,” R. Mutt, 1917. Flipped upside down, signed and placed on a pedestal, context turns an ordinary object into a question about all of art.",
    } as Bi,
    tapHint: { es: "Toca una palabra para inclinarla · agita para un poema nuevo", en: "Click a word to tilt it · shake for a new poem" } as Bi,
  },

  legacy: {
    work: "picabia-udnie",
    title: {
      es: "De la risa al <em>inconsciente</em>.",
      en: "From laughter to the <em>unconscious</em>.",
    } as Bi,
    paragraphs: [
      {
        es: "Dadá nunca quiso durar para siempre: un movimiento que se burla de las reglas no puede convertirse en academia. Hacia 1924 se disolvió, dejando como herencia el fotomontaje, la performance, el arte conceptual, el punk y cada meme contemporáneo que recorta y remezcla la cultura.",
        en: "Dada never wanted to last forever: a movement that mocks rules cannot turn into an academy. Around 1924 it dissolved, leaving behind photomontage, performance art, conceptual art, punk and every contemporary meme that cuts and remixes culture.",
      },
      {
        es: "Varios de sus poetas y pintores en París decidieron llevar aquel mismo azar un paso más adentro —ya no hacia el caos exterior, sino hacia los sueños y el inconsciente: el Surrealismo.",
        en: "Several of its poets and painters in Paris decided to push that same chance one step deeper — no longer into outer chaos, but into dreams and the unconscious: Surrealism.",
      },
    ] as Bi[],
  },

  next: {
    title: {
      es: "Del azar al <em>sueño</em>.",
      en: "From chance to the <em>dream</em>.",
    } as Bi,
    text: {
      es: "La sexta y última parada de la Ruta 5 —y la sala número 26 del museo— abre las puertas del inconsciente: el Surrealismo.",
      en: "The sixth and final stop of Route 5 —and the 26th room of the museum— opens the doors of the unconscious: Surrealism.",
    } as Bi,
    stopLabel: { es: "Parada VI · Ruta 5 · En preparación", en: "Stop VI · Route 5 · In preparation" } as Bi,
    stopOpen: { es: "Parada VI · Ruta 5", en: "Stop VI · Route 5" } as Bi,
  },

  ticket: {
    title: { es: "Tu boleto de <em>esta sala</em>.", en: "Your ticket for <em>this room</em>." } as Bi,
    text: {
      es: "Quinta parada de la Ruta 5 completada. Te llevas el sello del Cabaret Voltaire: tijeras, humor ácido y permiso para dudar de todo.",
      en: "Fifth stop of Route 5 complete. You take home the stamp of Cabaret Voltaire: scissors, sharp humour and permission to question everything.",
    } as Bi,
    kicker: { es: "Ruta 5 · Parada V", en: "Route 5 · Stop V" } as Bi,
    line: {
      es: "A veces la mejor forma de entender el arte es ponerlo patas arriba.",
      en: "Sometimes the best way to understand art is to turn it upside down.",
    } as Bi,
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" } as Bi,
  },
};
