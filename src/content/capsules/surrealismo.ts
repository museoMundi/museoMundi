import type { Locale } from "@/i18n/config";

type Bi = Record<Locale, string>;

/** Sala del Surrealismo — Sexta y última parada de la Ruta 5, y sala 26 de 26 de Museo Mundi. */
export const surrealismo = {
  readingMinutes: 5,
  hero: {
    work: "klee-magia",
    back: { es: "Todas las salas", en: "All rooms" } as Bi,
    reading: { es: "min de lectura", en: "min read" } as Bi,
    line: {
      es: "Abrir las compuertas del sueño y del inconsciente para pintar aquello que la lógica nunca podría inventar.",
      en: "Opening the floodgates of dreams and the unconscious to paint what logic could never invent.",
    } as Bi,
  },

  before: {
    work: "doesburg-dada",
    title: {
      es: "De la risa dadá a la <em>puerta del sueño</em>.",
      en: "From Dada laughter to the <em>door of dreams</em>.",
    } as Bi,
    paragraphs: [
      {
        es: "En octubre de 1924, el poeta francés André Breton —antiguo compañero de los dadaístas en París— publicó el Primer Manifiesto Surrealista. Si Dadá había usado el azar para destruir las viejas certezas, el Surrealismo quería usar el azar, la hipnosis y las ideas de Sigmund Freud para construir un territorio nuevo: la «surrealidad», donde el sueño y la vigilia se funden.",
        en: "In October 1924, French poet André Breton —a former ally of the Paris Dadaists— published the First Surrealist Manifesto. If Dada had used chance to demolish old certainties, Surrealism wanted to use chance, hypnosis and Sigmund Freud’s ideas to build a new territory: “surreality,” where dream and waking life merge.",
      },
      {
        es: "En la primera exposición surrealista de París (1925) convivieron artistas tan distintos como Paul Klee, Joan Miró, Max Ernst y Giorgio de Chirico, y pronto se sumarían René Magritte, Salvador Dalí, Leonora Carrington y Remedios Varo. Todos buscaban lo mismo: soltar el control de la mente consciente.",
        en: "The first Surrealist exhibition in Paris (1925) brought together artists as varied as Paul Klee, Joan Miró, Max Ernst and Giorgio de Chirico, soon joined by René Magritte, Salvador Dalí, Leonora Carrington and Remedios Varo. All sought the same thing: letting go of conscious control.",
      },
    ] as Bi[],
  },

  gypsy: {
    work: "rousseau-gitana",
    zoomFocus: "52% 48%",
    title: {
      es: "La calma <em>imposible</em> de un sueño.",
      en: "The <em>impossible</em> calm of a dream.",
    } as Bi,
    paragraphs: [
      {
        es: "Antes de que existiera la palabra «surrealismo», Henri Rousseau ya había pintado su imagen más hipnótica. En La gitana dormida (1897), una mujer descansa en mitad del desierto junto a su mandolina y su cántaro mientras un león la huele en silencio bajo la luna llena.",
        en: "Before the word “surrealism” even existed, Henri Rousseau had already painted its most hypnotic image. In The Sleeping Gypsy (1897), a woman rests in the middle of the desert beside her mandolin and jug while a lion sniffs her silently beneath a full moon.",
      },
      {
        es: "Todo está pintado con nitidez casi infantil, sin sombras borrosas ni dramatismo, y justamente por eso inquieta tanto. Los surrealistas adoraban a Rousseau: entendieron que un sueño convence más cuando se pinta con precisión fotográfica.",
        en: "Everything is painted with crisp, almost childlike clarity, without blurry mist or melodrama — and that is precisely why it feels so uncanny. The Surrealists worshipped Rousseau: they realized a dream feels most real when painted with razor-sharp precision.",
      },
    ] as Bi[],
  },

  dream: {
    work: "klee-magia",
    title: {
      es: "El universo <em>a media noche</em>.",
      en: "The universe <em>at midnight</em>.",
    } as Bi,
    intro: {
      es: "En Magia de los peces (1925), Paul Klee —invitado de honor en la primera exposición surrealista— construye un teatro nocturno donde peces, flores y un reloj flotan sin gravedad. Baja para leer sus tres claves.",
      en: "In Fish Magic (1925), Paul Klee —featured in the very first Surrealist exhibition— builds a nocturnal theatre where fish, flowers and a clock float without gravity. Scroll to read its three keys.",
    } as Bi,
    steps: [
      {
        title: { es: "Automatismo psíquico", en: "Psychic automatism" } as Bi,
        text: {
          es: "Klee llamaba a su método «sacar a pasear una línea». Dejar que la mano se mueva antes de que la razón decida permite que aparezcan criaturas, rostros y signos directamente desde el subconsciente.",
          en: "Klee called his method “taking a line for a walk.” Letting the hand move before reason interferes allows creatures, faces and signs to surface straight from the subconscious.",
        } as Bi,
      },
      {
        title: { es: "Objetos fuera de lugar", en: "Objects out of place" } as Bi,
        text: {
          es: "Un reloj en medio del océano, flores que crecen junto a peces dorados, una luna que mira desde la esquina: el surrealismo despierta el asombro juntando dos cosas que nunca deberían encontrarse.",
          en: "A clock floating in mid-ocean, flowers blooming beside golden fish, a moon peering from the corner: Surrealism sparks wonder by uniting two things that should never meet.",
        } as Bi,
      },
      {
        title: { es: "El cuadro como ventana mental", en: "The canvas as a mental window" } as Bi,
        text: {
          es: "Cinco siglos después del Renacimiento, la pintura vuelve a abrir una ventana —pero ya no hacia una plaza de Florencia, sino hacia el interior de la mente dormida.",
          en: "Five centuries after the Renaissance, painting opens a window once more — no longer onto a Florentine square, but straight into the sleeping mind.",
        } as Bi,
      },
    ],
  },

  masters: {
    title: {
      es: "Cuatro puertas al <em>inconsciente</em>.",
      en: "Four doors to the <em>unconscious</em>.",
    } as Bi,
    intro: {
      es: "Del automatismo poético a los encuentros imposibles en la selva y las máquinas imaginarias: cuatro obras que enseñaron a mirar con los ojos cerrados.",
      en: "From poetic automatism to impossible jungle encounters and imaginary machines: four works that taught us to see with our eyes closed.",
    } as Bi,
    items: [
      {
        work: "rousseau-gitana",
        text: {
          es: "Henri Rousseau (La gitana dormida, 1897): silencio absoluto, luna llena y peligro detenido en un instante fuera del tiempo.",
          en: "Henri Rousseau (The Sleeping Gypsy, 1897): absolute silence, full moon and danger suspended in a moment outside time.",
        } as Bi,
      },
      {
        work: "klee-maquina",
        text: {
          es: "Paul Klee (La máquina de gorjear, 1922): cuatro pájaros mecánicos atados a una manivela sobre un abismo azul — humor tierno e inquietud onírica.",
          en: "Paul Klee (Twittering Machine, 1922): four wire-thin mechanical birds perched on a crank above a blue abyss — tender humour meets dreamlike unease.",
        } as Bi,
      },
      {
        work: "rousseau-sueno",
        text: {
          es: "El sueño (1910): un sofá de terciopelo rojo de París aparece intacto en mitad de una selva nocturna poblada de leones y flores gigantes.",
          en: "The Dream (1910): a Parisian red velvet sofa appears intact in the middle of a moonlit jungle alive with lions and giant blossoms.",
        } as Bi,
      },
      {
        work: "klee-senecio",
        text: {
          es: "Paul Klee (Senecio, 1922): una cabeza hecha de fragmentos geométricos y ojos desiguales que recuerda tanto una máscara antigua como un personaje de sueño.",
          en: "Paul Klee (Senecio, 1922): a head assembled from geometric patches and mismatched eyes, evoking both an ancient mask and a dream figure.",
        } as Bi,
      },
    ],
  },

  lab: {
    title: {
      es: "El <em>cadáver exquisito</em>.",
      en: "The <em>exquisite corpse</em>.",
    } as Bi,
    intro: {
      es: "En 1925, los surrealistas inventaron en París su juego favorito: doblar una hoja en tres partes para que cada persona dibujara cabeza, torso y base sin ver lo anterior. Al desplegarla nacía una criatura imposible. Combina fragmentos de obras del museo o despliega un sueño al azar.",
      en: "In 1925, Paris Surrealists invented their favourite parlour game: folding a sheet into three bands so each person drew head, torso and base unseen. Unfolded, an impossible creature appeared. Mix slices of museum artworks or unfold a dream at random.",
    } as Bi,
    labTitle: { es: "El cadáver exquisito", en: "Exquisite corpse" } as Bi,
    label: {
      es: "Laboratorio surrealista: cadáver exquisito interactivo en tres bandas con obras del museo",
      en: "Surrealist lab: interactive three-band exquisite corpse assembled from museum artworks",
    } as Bi,
    unfoldBtn: { es: "Desplegar al azar", en: "Unfold at random" } as Bi,
    foldsBtn: { es: "Pliegues del papel", en: "Paper folds" } as Bi,
    bands: {
      head: { es: "Cabeza", en: "Head" } as Bi,
      torso: { es: "Centro", en: "Torso" } as Bi,
      base: { es: "Base", en: "Base" } as Bi,
    },
    prev: { es: "Anterior", en: "Previous" } as Bi,
    next: { es: "Siguiente", en: "Next" } as Bi,
  },

  legacy: {
    work: "rousseau-sueno",
    title: {
      es: "Un viaje de <em>treinta mil años</em>.",
      en: "A journey of <em>thirty thousand years</em>.",
    } as Bi,
    paragraphs: [
      {
        es: "El Surrealismo demostró que el arte nunca se agotará mientras exista la imaginación humana. Su huella late en el cine de Buñuel, Lynch y Miyazaki, en la literatura latinoamericana del realismo mágico, en la fotografía, los videojuegos y la música contemporánea.",
        en: "Surrealism proved that art will never run dry as long as human imagination exists. Its pulse beats through the cinema of Buñuel, Lynch and Miyazaki, Latin American magical realism, photography, video games and contemporary music.",
      },
      {
        es: "Con esta sala se completan las 26 épocas de Museo Mundi: desde las manos sopladas con ocre en la Patagonia hace trece mil años hasta los sueños pintados del siglo XX. Ningún estilo sustituyó del todo al anterior; todos siguen vivos esperando que vuelvas a mirarlos.",
        en: "With this room, all 26 eras of Museo Mundi are complete: from ochre hands blown onto Patagonian rock thirteen thousand years ago to the painted dreams of the twentieth century. No style ever fully replaced the last; all remain alive, waiting for you to look again.",
      },
    ] as Bi[],
  },

  next: {
    title: {
      es: "Las <em>26 salas</em> están abiertas.",
      en: "All <em>26 rooms</em> are open.",
    } as Bi,
    text: {
      es: "Has llegado al final de la quinta y última ruta del museo. Vuelve al mapa completo para recorrer cualquiera de las cinco rutas o perderte libremente por la historia del arte.",
      en: "You have reached the end of the fifth and final route of the museum. Return to the full map to revisit any of the five routes or wander freely through art history.",
    } as Bi,
    stopLabel: { es: "Ruta 5 · Completa (6 de 6) · 26/26 salas", en: "Route 5 · Complete (6 of 6) · 26/26 rooms" } as Bi,
    cta: { es: "Volver al recorrido completo", en: "Back to the full journey" } as Bi,
  },

  ticket: {
    title: { es: "Tu último <em>boleto</em>.", en: "Your final <em>ticket</em>." } as Bi,
    text: {
      es: "Sexta y última parada de la Ruta 5 completada. Te llevas la llave de la sala 26: azul medianoche, oro lunar y permiso para soñar despierto.",
      en: "Sixth and final stop of Route 5 complete. You take home the key to room 26: midnight blue, lunar gold and permission to daydream.",
    } as Bi,
    kicker: { es: "Ruta 5 · Parada VI · Sala 26/26", en: "Route 5 · Stop VI · Room 26/26" } as Bi,
    line: {
      es: "Donde termina la lógica, empieza el sueño.",
      en: "Where logic ends, the dream begins.",
    } as Bi,
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" } as Bi,
  },
};
