import type { Locale } from "@/i18n/config";

type Bi = Record<Locale, string>;

/** Sala del Futurismo — Cuarta parada de la Ruta 5 (Las vanguardias del siglo XX). */
export const futurismo = {
  readingMinutes: 5,
  hero: {
    work: "boccioni-ciclista",
    back: { es: "Todas las salas", en: "All rooms" } as Bi,
    reading: { es: "min de lectura", en: "min read" } as Bi,
    line: {
      es: "Velocidad, máquinas, ruido y líneas de fuerza: el cuadro deja de estar quieto y sale disparado.",
      en: "Speed, machines, noise and lines of force: the painting stops standing still and surges forward.",
    } as Bi,
  },

  before: {
    work: "gris-picasso",
    title: {
      es: "Poner los cubos a <em>cien por hora</em>.",
      en: "Sending the cubes at <em>a hundred miles an hour</em>.",
    } as Bi,
    paragraphs: [
      {
        es: "En 1909, el poeta italiano Filippo Tommaso Marinetti publicó el Manifiesto Futurista en la portada de Le Figaro en París. Su provocación sacudió a toda Europa: «Un automóvil rugiente es más hermoso que la Victoria de Samotracia». Los futuristas odiaban los museos silenciosos y querían pintar fábricas, trenes, electricidad y multitudes.",
        en: "In 1909, Italian poet Filippo Tommaso Marinetti published the Futurist Manifesto on the front page of Le Figaro in Paris. His provocation shook Europe: “A roaring motor car is more beautiful than the Winged Victory of Samothrace.” The Futurists despised quiet museums and wanted to paint factories, trains, electricity and crowds.",
      },
      {
        es: "De los cubistas tomaron los planos fragmentados, pero les pareció que un bodegón de guitarra y botella seguía demasiado quieto. Umberto Boccioni y sus compañeros tomaron esas facetas y les inyectaron energía cinética, luz eléctrica y vértigo.",
        en: "From the Cubists they borrowed fractured planes, yet felt that a still life of a guitar and bottle remained far too motionless. Umberto Boccioni and his companions took those facets and injected them with kinetic energy, electric light and rush.",
      },
    ] as Bi[],
  },

  city: {
    work: "boccioni-ciudad",
    zoomFocus: "52% 48%",
    title: {
      es: "La ciudad en <em>construcción</em>.",
      en: "The city under <em>construction</em>.",
    } as Bi,
    paragraphs: [
      {
        es: "En La ciudad se levanta (1910), Umberto Boccioni pinta el crecimiento febril de Milán. Caballos de tiro gigantescos arrastran carros entre andamios, chimeneas y obreros, fundidos todos en un remolino de pinceladas incandescentes.",
        en: "In The City Rises (1910), Umberto Boccioni paints Milan’s feverish growth. Colossal draft horses haul carts past scaffolding, smokestacks and workers, all fused into a whirlpool of incandescent brushstrokes.",
      },
      {
        es: "Aquí no hay contornos cerrados: el cuerpo del caballo se derrama en el aire que atraviesa y los edificios del fondo vibran con el mismo impulso. El protagonista ya no es una persona ni un paisaje, sino la fuerza física del trabajo moderno.",
        en: "There are no closed outlines here: the horse’s body spills into the air it slices through, and the distant buildings vibrate with the same surge. The protagonist is no longer a person or a landscape, but the sheer physical force of modern labour.",
      },
    ] as Bi[],
  },

  speed: {
    work: "boccioni-ciclista",
    title: {
      es: "Pintar la <em>velocidad</em>.",
      en: "Painting <em>speed</em>.",
    } as Bi,
    intro: {
      es: "¿Cómo se pinta algo que no se puede detener? En Dinamismo de un ciclista (1913), Boccioni disuelve la bicicleta y el cuerpo en pura trayectoria. Baja para leer sus tres recursos.",
      en: "How do you paint something that refuses to hold still? In Dynamism of a Cyclist (1913), Boccioni dissolves bicycle and rider into pure trajectory. Scroll to read his three devices.",
    } as Bi,
    steps: [
      {
        title: { es: "Un caballo al galope tiene veinte patas", en: "A running horse has twenty legs" } as Bi,
        text: {
          es: "Inspirados en la cronofotografía de exposiciones múltiples, los futuristas superponen varios instantes en una sola imagen: el ciclista está donde estuvo hace medio segundo y donde estará en el siguiente.",
          en: "Inspired by multi-exposure chronophotography, Futurists stack several instants into one image: the cyclist is where he was half a second ago and where he will be next.",
        } as Bi,
      },
      {
        title: { es: "Líneas de fuerza (linee-forza)", en: "Lines of force (linee-forza)" } as Bi,
        text: {
          es: "Cuñas diagonales, conos de luz y arcos afilados cruzan el lienzo de izquierda a derecha. No dibujan objetos: dibujan el empuje del viento y la dirección del impulso.",
          en: "Diagonal wedges, cones of light and sharp arcs slash across the canvas from left to right. They do not draw objects: they draw the push of wind and the direction of momentum.",
        } as Bi,
      },
      {
        title: { es: "Fusión con el aire", en: "Merging with the air" } as Bi,
        text: {
          es: "El cuerpo humano y la máquina se funden con el entorno. El azul del cielo entra dentro del torso y el rojo del ciclista se dispara hacia el fondo: velocidad y espacio son una sola materia.",
          en: "Human body and machine merge with their surroundings. Sky blue cuts straight through the torso and the rider’s red shoots into the background: speed and space become one substance.",
        } as Bi,
      },
    ],
  },

  masters: {
    title: {
      es: "Ruido, acero y <em>luces eléctricas</em>.",
      en: "Noise, steel and <em>electric lights</em>.",
    } as Bi,
    intro: {
      es: "El Futurismo no se quedó en el caballete: quiso rediseñar el ruido de la calle, la arquitectura de las ciudades del futuro y la noche iluminada de Nueva York.",
      en: "Futurism never stayed on the easel: it set out to redesign street noise, the architecture of future cities and the neon nights of New York.",
    } as Bi,
    items: [
      {
        work: "boccioni-ciudad",
        text: {
          es: "Umberto Boccioni (La ciudad se levanta, 1910): el nacimiento explosivo de la metrópoli industrial en un torbellino de color puro.",
          en: "Umberto Boccioni (The City Rises, 1910): the explosive birth of the industrial metropolis in a whirlwind of pure colour.",
        } as Bi,
      },
      {
        work: "boccioni-calle",
        text: {
          es: "La calle entra en la casa (1911): una mujer se asoma al balcón y todo el estruendo de obreros, caballos y fachadas se vuelca hacia adentro.",
          en: "The Street Enters the House (1911): a woman leans over a balcony and the entire uproar of workers, horses and facades rushes inward.",
        } as Bi,
      },
      {
        work: "santelia-estacion",
        text: {
          es: "Antonio Sant’Elia (La Città Nuova, 1914): estaciones multinivel para trenes y aeroplanos con ascensores exteriores que anticiparon la ciencia ficción del siglo XX.",
          en: "Antonio Sant’Elia (La Città Nuova, 1914): multi-level hubs for trains and airplanes with exterior elevators that anticipated twentieth-century sci-fi.",
        } as Bi,
      },
      {
        work: "stella-coney",
        text: {
          es: "Joseph Stella (Batalla de luces, Coney Island, 1913–14): el futurismo cruza el Atlántico y estalla en las montañas rusas y bombillas eléctricas de Nueva York.",
          en: "Joseph Stella (Battle of Lights, Coney Island, 1913–14): Futurism crosses the Atlantic and explodes across New York’s roller coasters and electric bulbs.",
        } as Bi,
      },
    ],
  },

  lab: {
    boccioniWork: "boccioni-ciclista",
    stellaWork: "stella-coney",
    title: {
      es: "El rastro del <em>movimiento</em>.",
      en: "The trail of <em>motion</em>.",
    } as Bi,
    intro: {
      es: "Acelera la imagen para superponer estelas cronofotográficas en movimiento, enciende las líneas de fuerza diagonales que cortan el aire y comprueba cómo una pintura quieta empieza a vibrar.",
      en: "Accelerate the image to stack chronophotographic motion echoes, switch on diagonal lines of force slicing through the air, and watch a still painting begin to surge.",
    } as Bi,
    labTitle: { es: "El rastro del movimiento", en: "The trail of motion" } as Bi,
    label: {
      es: "Laboratorio futurista: estelas cronofotográficas de velocidad y líneas de fuerza",
      en: "Futurist lab: chronophotographic speed trails and lines of force",
    } as Bi,
    hint: {
      es: "Sube la velocidad · activa las líneas de fuerza · cambia de obra",
      en: "Increase speed · raise lines of force · switch painting",
    } as Bi,
    speedLabel: { es: "Velocidad (estelas)", en: "Speed (echo trails)" } as Bi,
    speedStill: { es: "Quieto", en: "Still" } as Bi,
    speedFast: { es: "Máxima", en: "Full speed" } as Bi,
    forceLabel: { es: "Líneas de fuerza", en: "Lines of force" } as Bi,
    workSwitch: {
      boccioni: { es: "Boccioni · Ciclista", en: "Boccioni · Cyclist" } as Bi,
      stella: { es: "Stella · Coney Island", en: "Stella · Coney Island" } as Bi,
    },
  },

  legacy: {
    work: "santelia-estacion",
    title: {
      es: "El sueño de la máquina y su <em>despertar</em>.",
      en: "The dream of the machine and its <em>awakening</em>.",
    } as Bi,
    paragraphs: [
      {
        es: "La fascinación futurista por la máquina y la fuerza tuvo un lado oscuro: muchos celebraron la Primera Guerra Mundial como «la higiene del mundo». La realidad industrial de las trincheras fue devastadora —el propio Umberto Boccioni y el arquitecto Antonio Sant’Elia murieron en 1916 antes de cumplir los treinta y cinco años.",
        en: "Futurism’s fascination with machines and force had a dark side: many celebrated World War I as “the world’s only hygiene.” The industrial reality of the trenches was devastating — both Umberto Boccioni and architect Antonio Sant’Elia died in 1916 before turning thirty-five.",
      },
      {
        es: "Su lenguaje visual sobrevivió en el cómic, la tipografía moderna y el cine futurista como Metrópolis. Pero frente al horror absurdo de esa misma guerra, en un cabaret de Zúrich estalló la respuesta exactamente opuesta: reírse de toda lógica y de toda máquina. Había nacido Dadá.",
        en: "Its visual language lived on in comics, modern typography and sci-fi cinema like Metropolis. Yet in response to the senseless horror of that very war, a Zurich cabaret erupted with the exact opposite answer: laughing at all logic and every machine. Dada was born.",
      },
    ] as Bi[],
  },

  next: {
    title: {
      es: "Frente a la máquina, el <em>absurdo</em>.",
      en: "Against the machine, <em>absurdity</em>.",
    } as Bi,
    text: {
      es: "La quinta parada de la Ruta 5 llega al Cabaret Voltaire de Zúrich en 1916: poesía sin sentido, fotomontajes y objetos cotidianos que cuestionan qué es el arte.",
      en: "The fifth stop of Route 5 arrives at Zurich’s Cabaret Voltaire in 1916: nonsense poetry, photomontage and everyday objects asking what art even is.",
    } as Bi,
    stopLabel: { es: "Parada V · Ruta 5 · En preparación", en: "Stop V · Route 5 · In preparation" } as Bi,
    stopOpen: { es: "Parada V · Ruta 5", en: "Stop V · Route 5" } as Bi,
  },

  ticket: {
    title: { es: "Tu boleto de <em>esta sala</em>.", en: "Your ticket for <em>this room</em>." } as Bi,
    text: {
      es: "Cuarta parada de la Ruta 5 completada. Te llevas el pulso eléctrico de Milán: acero, naranja señal y el vértigo de la velocidad.",
      en: "Fourth stop of Route 5 complete. You take home the electric pulse of Milan: steel, signal orange and the rush of speed.",
    } as Bi,
    kicker: { es: "Ruta 5 · Parada IV", en: "Route 5 · Stop IV" } as Bi,
    line: {
      es: "Un cuadro donde nada se detiene ni un segundo.",
      en: "A painting where nothing stands still for a second.",
    } as Bi,
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" } as Bi,
  },
};
