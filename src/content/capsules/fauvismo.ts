import type { Locale } from "@/i18n/config";

type Bi = Record<Locale, string>;

/** Sala del Fauvismo — Primera parada de la Ruta 5 (Las vanguardias del siglo XX). */
export const fauvismo = {
  readingMinutes: 5,
  hero: {
    work: "matisse-ventana",
    back: { es: "Todas las salas", en: "All rooms" } as Bi,
    reading: { es: "min de lectura", en: "min read" } as Bi,
    line: {
      es: "El color sale directo del tubo, rompe con la realidad y grita a plena luz del Mediterráneo.",
      en: "Colour comes straight from the tube, breaks with reality and shouts in full Mediterranean light.",
    } as Bi,
  },

  before: {
    work: "van-gogh-trigal",
    title: {
      es: "La <em>jaula</em> de las fieras.",
      en: "The <em>cage</em> of wild beasts.",
    } as Bi,
    paragraphs: [
      {
        es: "En el Salón de Otoño de París de 1905, la sala VII desató un escándalo inmediato. En medio de lienzos cubiertos de bermellones, verdes ácidos y azules eléctricos de Henri Matisse, André Derain y sus amigos, alguien había colocado una pequeña escultura clásica de bronce. El crítico Louis Vauxcelles soltó una frase que quedó para la historia: «¡Donatello entre las fieras!» (Donatello chez les fauves).",
        en: "At the 1905 Paris Salon d’Automne, Room VII caused an immediate scandal. Amid canvases ablaze with vermilions, acid greens and electric blues by Henri Matisse, André Derain and their circle stood a small classical bronze sculpture. Critic Louis Vauxcelles coined the phrase that stuck forever: “Donatello among the wild beasts!” (Donatello chez les fauves).",
      },
      {
        es: "Van Gogh y Gauguin habían abierto la puerta para que el color expresara emociones; los fauvistas la arrancaron de sus bisagras. Un árbol ya no tenía por qué ser marrón ni una sombra gris: el color mandaba por sí solo.",
        en: "Van Gogh and Gauguin had opened the door for colour to express emotion; the Fauves tore it off its hinges. A tree no longer had to be brown nor a shadow grey: colour ruled on its own terms.",
      },
    ] as Bi[],
  },

  collioure: {
    work: "derain-montanas",
    zoomFocus: "50% 48%",
    title: {
      es: "Un verano que <em>incendió</em> la pintura.",
      en: "One summer that <em>set painting ablaze</em>.",
    } as Bi,
    paragraphs: [
      {
        es: "Todo explotó unos meses antes, en el verano de 1905, en Collioure —un pequeño puerto mediterráneo junto a la frontera española—. Allí Henri Matisse y André Derain pintaron codo a codo bajo un sol cegador que parecía devorar las sombras.",
        en: "It all ignited a few months earlier, in the summer of 1905, in Collioure — a small Mediterranean fishing port near the Spanish border. There Henri Matisse and André Derain painted side by side beneath a blinding sun that seemed to swallow every shadow.",
      },
      {
        es: "En estas Montañas en Collioure, Derain convierte los troncos en llamas bermellón, las copas en bloques verde esmeralda y los caminos en franjas amarillas. Entre pincelada y pincelada deja asomar el blanco crudo del lienzo para que la luz vibre sin necesidad de aclarar el pigmento.",
        en: "In Mountains at Collioure, Derain turns tree trunks into vermilion flames, foliage into emerald blocks and paths into ribbons of yellow. Between thick brushstrokes he leaves raw white canvas showing so the light vibrates without diluting the pigment.",
      },
    ] as Bi[],
  },

  window: {
    work: "matisse-ventana",
    title: {
      es: "El color <em>sin pedir permiso</em>.",
      en: "Colour <em>without asking permission</em>.",
    } as Bi,
    intro: {
      es: "La ventana abierta, Collioure (1905) es el manifiesto silencioso de Matisse. Baja para ver cómo convierte una habitación cualquiera en pura energía cromática.",
      en: "Open Window, Collioure (1905) is Matisse’s quiet manifesto. Scroll to see how he turns an ordinary room into pure chromatic energy.",
    } as Bi,
    steps: [
      {
        title: { es: "Un muro verde y fucsia", en: "A teal and magenta wall" } as Bi,
        text: {
          es: "Ninguna pared de Collioure era verde aguamarina por un lado y magenta por el otro. Matisse abandona el «color local» de los objetos y pinta la temperatura emocional de la luz.",
          en: "No plaster wall in Collioure was aquamarine on one side and magenta on the other. Matisse abandons “local colour” and paints the emotional temperature of light.",
        } as Bi,
      },
      {
        title: { es: "Pinceladas directas del tubo", en: "Strokes straight from the tube" } as Bi,
        text: {
          es: "Más allá del balcón, las barcas, los mástiles y el mar se reducen a trazos rápidos de rosa, naranja y violeta. No hay retoques académicos: la rapidez del gesto mantiene vivo el pigmento.",
          en: "Beyond the balcony, boats, masts and sea dissolve into swift dashes of pink, orange and violet. There is no academic blending: the speed of the gesture keeps the pigment alive.",
        } as Bi,
      },
      {
        title: { es: "La ventana plana", en: "The flat window" } as Bi,
        text: {
          es: "Durante quinientos años la ventana fue el símbolo de la perspectiva renacentista. Matisse la aplana: las contraventanas, las macetas y el puerto vibran todos en el mismo plano de color.",
          en: "For five hundred years the window stood for Renaissance perspective. Matisse flattens it: shutters, flowerpots and harbour all vibrate on the same plane of colour.",
        } as Bi,
      },
    ],
  },

  masters: {
    title: {
      es: "Cuatro <em>fieras</em> del Salón de Otoño.",
      en: "Four <em>wild beasts</em> of the Salon d’Automne.",
    } as Bi,
    intro: {
      es: "Nunca firmaron un manifiesto ni tuvieron reglas fijas: los unía la libertad feroz con la que soltaban el color puro sobre la tela.",
      en: "They never signed a manifesto or wrote fixed rules: what united them was the fierce freedom with which they loosed pure colour onto canvas.",
    } as Bi,
    items: [
      {
        work: "derain-montanas",
        text: {
          es: "André Derain (Collioure, 1905): troncos rojos, sombras azul cobalto y trazos largos que construyen el paisaje como un mosaico de fuego.",
          en: "André Derain (Collioure, 1905): red trunks, cobalt shadows and broad strokes building the landscape like a mosaic of fire.",
        } as Bi,
      },
      {
        work: "derain-barcas",
        text: {
          es: "Barcas en el puerto de Collioure: el reflejo en el agua se parte en bloques puros de turquesa, ocre y bermellón sin mezcla previa en la paleta.",
          en: "Boats in the Harbor at Collioure: reflections shatter into pure blocks of turquoise, ochre and vermilion with no mixing on the palette.",
        } as Bi,
      },
      {
        work: "manguin-siesta",
        text: {
          es: "Henri Manguin (La siesta, 1905): el «fauvista voluptuoso» inunda la sombra de una habitación mediterránea con verdes intensos y naranjas cálidos.",
          en: "Henri Manguin (The Siesta, 1905): the “voluptuous Fauve” floods a shaded Mediterranean room with glowing greens and warm oranges.",
        } as Bi,
      },
      {
        work: "marquet-midi",
        text: {
          es: "Albert Marquet (Paisaje del Midi, 1906): síntesis extrema de planos limpios donde bastan tres golpes de color para sostener toda la luz del sur.",
          en: "Albert Marquet (Landscape in the Midi, 1906): bold simplification into clean planes where three strokes of colour hold the entire southern light.",
        } as Bi,
      },
    ],
  },

  lab: {
    derainWork: "derain-montanas",
    matisseWork: "matisse-ventana",
    title: {
      es: "El tubo <em>sin mezclar</em>.",
      en: "Straight <em>from the tube</em>.",
    } as Bi,
    intro: {
      es: "Matisse decía que un centímetro cuadrado de azul no es tan azul como un metro cuadrado del mismo azul. Baja la saturación para ver el paisaje con ojos realistas, llévala al máximo para entrar en Collioure 1905 y gira la rueda cromática para comprobar que el cuadro sigue funcionando cuando cambian los tonos.",
      en: "Matisse said that one square centimetre of blue is not as blue as a square metre of the same blue. Lower saturation to see the scene with realist eyes, push it to the max to enter Collioure 1905, and spin the hue wheel to prove the painting holds together even when every colour shifts.",
    } as Bi,
    labTitle: { es: "El tubo sin mezclar", en: "Straight from the tube" } as Bi,
    label: {
      es: "Laboratorio de color fauvista: liberación cromática y rotación de matiz",
      en: "Fauvist colour lab: chromatic liberation and hue rotation",
    } as Bi,
    hint: {
      es: "Sube la liberación del color · gira el matiz · cambia de obra",
      en: "Raise colour liberation · shift hue · switch painting",
    } as Bi,
    intensityLabel: { es: "Liberación del color", en: "Colour liberation" } as Bi,
    intensityLow: { es: "Color local", en: "Local colour" } as Bi,
    intensityHigh: { es: "Fauve 1905", en: "Fauve 1905" } as Bi,
    hueLabel: { es: "Giro cromático", en: "Hue rotation" } as Bi,
    workSwitch: {
      derain: { es: "Derain · Collioure", en: "Derain · Collioure" } as Bi,
      matisse: { es: "Matisse · Ventana", en: "Matisse · Window" } as Bi,
    },
    reset: { es: "Original 1905", en: "Original 1905" } as Bi,
  },

  legacy: {
    work: "derain-barcas",
    title: {
      es: "Tres años que <em>abrieron</em> el siglo XX.",
      en: "Three years that <em>unlocked</em> the 20th century.",
    } as Bi,
    paragraphs: [
      {
        es: "Como grupo, el Fauvismo apenas duró tres años, entre 1905 y 1908. Cada pintor tomó pronto su propio camino: Matisse hacia la armonía decorativa, Derain hacia formas más sólidas. Pero la ruptura ya era irreversible.",
        en: "As a group, Fauvism lasted barely three years, between 1905 and 1908. Each painter soon went his own way: Matisse toward decorative harmony, Derain toward solid form. Yet the break was irreversible.",
      },
      {
        es: "El Fauvismo fue la primera vanguardia del siglo XX. Al demostrar que el color no tiene que obedecer a la fotografía ni a la naturaleza, encendió la mecha que al otro lado del Rin estallaría en angustia, vértigo y forma rota: el Expresionismo.",
        en: "Fauvism was the first avant-garde of the twentieth century. By proving that colour never has to obey photography or nature, it lit the fuse that across the Rhine would explode into anguish, vertigo and fractured form: Expressionism.",
      },
    ] as Bi[],
  },

  next: {
    title: {
      es: "Del grito alegre al <em>grito interior</em>.",
      en: "From joyful shout to <em>inner cry</em>.",
    } as Bi,
    text: {
      es: "La segunda parada de la Ruta 5 cruza la frontera hacia Alemania: el mismo color feroz, ahora doblado para expresar ansiedad, vértigo y emoción desnuda.",
      en: "The second stop of Route 5 crosses the border into Germany: the same fierce colour, now twisted to express anxiety, vertigo and raw emotion.",
    } as Bi,
    stopLabel: { es: "Parada II · Ruta 5 · En preparación", en: "Stop II · Route 5 · In preparation" } as Bi,
    stopOpen: { es: "Parada II · Ruta 5", en: "Stop II · Route 5" } as Bi,
  },

  ticket: {
    title: { es: "Tu boleto de <em>esta sala</em>.", en: "Your ticket for <em>this room</em>." } as Bi,
    text: {
      es: "Primera parada de la Ruta 5 completada. Te llevas el sello del verano de Collioure: bermellón puro, verde esmeralda y cero miedo al color.",
      en: "First stop of Route 5 complete. You take home the stamp of the Collioure summer: pure vermilion, emerald green and zero fear of colour.",
    } as Bi,
    kicker: { es: "Ruta 5 · Parada I", en: "Route 5 · Stop I" } as Bi,
    line: {
      es: "El día en que el color dejó de pedir permiso a la realidad.",
      en: "The day colour stopped asking reality for permission.",
    } as Bi,
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" } as Bi,
  },
};
