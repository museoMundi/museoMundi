import type { Locale } from "@/i18n/config";

type Bi = Record<Locale, string>;

/** Sala del Expresionismo — Segunda parada de la Ruta 5 (Las vanguardias del siglo XX). */
export const expresionismo = {
  readingMinutes: 5,
  hero: {
    work: "marc-molino",
    back: { es: "Todas las salas", en: "All rooms" } as Bi,
    reading: { es: "min de lectura", en: "min read" } as Bi,
    line: {
      es: "Deformar el mundo exterior hasta que muestre lo que duele, tiembla o arde por dentro.",
      en: "Distorting the outer world until it reveals what aches, trembles or burns within.",
    } as Bi,
  },

  before: {
    work: "matisse-ventana",
    title: {
      es: "Del sol de Collioure al <em>grito interior</em>.",
      en: "From Collioure’s sun to the <em>inner cry</em>.",
    } as Bi,
    paragraphs: [
      {
        es: "En el mismo año 1905 en que los fauvistas celebraban la luz del Mediterráneo en París, cuatro jóvenes estudiantes de arquitectura fundaban en Dresde un grupo llamado Die Brücke («El Puente»). Querían usar el mismo color feroz, pero no para pintar la alegría de un balcón soleado, sino la tensión nerviosa de la ciudad moderna, la soledad y el presentimiento de la guerra.",
        en: "In the very same year 1905 that the Fauves celebrated Mediterranean sunlight in Paris, four young architecture students in Dresden founded a group called Die Brücke (“The Bridge”). They wanted that same fierce colour — not to paint a sunlit balcony, but to expose the nervous tension of the modern city, solitude and the looming shadow of war.",
      },
      {
        es: "Poco después nació en Múnich Der Blaue Reiter («El Jinete Azul»), liderado por Franz Marc y Vasili Kandinsky. Si el Impresionismo pintaba la impresión que el mundo deja en el ojo, el Expresionismo dio la vuelta al proceso: sacar la emoción del interior y estamparla sobre la realidad.",
        en: "Soon after, Der Blaue Reiter (“The Blue Rider”) emerged in Munich, led by Franz Marc and Vasily Kandinsky. If Impressionism painted the impression the world left on the eye, Expressionism reversed the direction: forcing inner emotion outward onto reality.",
      },
    ] as Bi[],
  },

  night: {
    work: "munch-ventana",
    zoomFocus: "50% 42%",
    title: {
      es: "Pintar lo que <em>no se ve</em> en la noche.",
      en: "Painting what <em>cannot be seen</em> at night.",
    } as Bi,
    paragraphs: [
      {
        es: "Antes incluso de 1905, el noruego Edvard Munch ya había abierto el camino. En La muchacha junto a la ventana (1893), la habitación casi desaparece en una penumbra azulada: una figura solitaria se asoma a la luz fría de la luna que cae como un corte sobre el suelo.",
        en: "Even before 1905, Norwegian painter Edvard Munch had already blazed the trail. In The Girl by the Window (1893), the room nearly dissolves into blue-black dusk: a solitary figure leans toward cold moonlight that slices across the floor.",
      },
      {
        es: "«No pinto lo que veo, sino lo que vi», escribió Munch. El espacio se inclina, las sombras se alargan y el color deja de describir muebles o paredes para describir la espera, el silencio y la angustia.",
        en: "“I do not paint what I see, but what I saw,” Munch wrote. Space tilts, shadows stretch, and colour stops describing furniture or walls to describe waiting, silence and dread.",
      },
    ] as Bi[],
  },

  mill: {
    work: "marc-molino",
    title: {
      es: "Un mundo <em>quebrado</em> por el color.",
      en: "A world <em>fractured</em> by colour.",
    } as Bi,
    intro: {
      es: "En El molino embrujado (1913), Franz Marc parte el paisaje en prismas de color simbólico un año antes de la Primera Guerra Mundial. Baja para leer sus tres fuerzas.",
      en: "In The Bewitched Mill (1913), Franz Marc shatters the landscape into prisms of symbolic colour one year before World War I. Scroll to read its three forces.",
    } as Bi,
    steps: [
      {
        title: { es: "Color como código emocional", en: "Colour as emotional code" } as Bi,
        text: {
          es: "Para Franz Marc, el azul encarnaba lo espiritual y severo; el amarillo, lo cálido y sereno; el rojo, la materia brutal que debía ser domada. Aquí los tres chocan en cascada.",
          en: "For Franz Marc, blue embodied the spiritual and austere; yellow, warmth and serenity; red, raw matter that had to be tamed. Here all three collide in a cascade.",
        } as Bi,
      },
      {
        title: { es: "Formas angulosas y talladas", en: "Angular, carved forms" } as Bi,
        text: {
          es: "Los expresionistas revivieron la xilografía medieval alemana: contornos afilados, diagonales que se cortan como madera tallada a cuchillo y cero suavidad académica.",
          en: "Expressionists revived medieval German woodcuts: jagged contours, diagonals cut like knife-carved timber and zero academic smoothness.",
        } as Bi,
      },
      {
        title: { es: "Animales dentro de la tormenta", en: "Animals inside the storm" } as Bi,
        text: {
          es: "En la esquina inferior derecha se esconden pequeños pájaros y ciervos bajo el torrente del molino. Marc creía que los animales percibían el mundo con una pureza que los humanos habían perdido.",
          en: "In the lower right corner, small birds and deer shelter beneath the mill’s torrent. Marc believed animals experienced the world with a purity humanity had lost.",
        } as Bi,
      },
    ],
  },

  masters: {
    title: {
      es: "Cuatro rostros del <em>vértigo</em>.",
      en: "Four faces of <em>vertigo</em>.",
    } as Bi,
    intro: {
      es: "De los grabados afilados de Edvard Munch y Die Brücke a la potencia silenciosa de Paula Modersohn-Becker: cuatro obras que ponen la emoción por delante de la proporción.",
      en: "From the jagged prints of Edvard Munch and Die Brücke to the quiet power of Paula Modersohn-Becker: four works that put emotion ahead of proportion.",
    } as Bi,
    items: [
      {
        work: "munch-grito",
        text: {
          es: "Edvard Munch (El grito, 1895): en esta litografía las ondas del cielo y el fiordo atraviesan la figura hasta convertir todo el paisaje en el eco de un solo grito.",
          en: "Edvard Munch (The Scream, 1895): in this lithograph, waves of sky and fjord ripple straight through the figure until the whole landscape echoes a single scream.",
        } as Bi,
      },
      {
        work: "kirchner-brucke",
        text: {
          es: "Ernst Ludwig Kirchner (Cartel para Die Brücke, 1907): trazos nerviosos y angulosos anunciando la primera vanguardia alemana en las calles de Dresde.",
          en: "Ernst Ludwig Kirchner (Poster for Die Brücke, 1907): raw, angular strokes announcing Germany’s first avant-garde on the streets of Dresden.",
        } as Bi,
      },
      {
        work: "modersohn-florero",
        text: {
          es: "Paula Modersohn-Becker (c. 1902): pionera absoluta del expresionismo alemán, simplifica frutas y cerámica en volúmenes densos y cargados de materia.",
          en: "Paula Modersohn-Becker (c. 1902): a trailblazing pioneer of German Expressionism, simplifying fruit and pottery into dense, tactile volumes.",
        } as Bi,
      },
      {
        work: "munch-ventana",
        text: {
          es: "La muchacha junto a la ventana (1893): la penumbra azul y la luz cortada convierten una escena doméstica en un retrato psicológico de la soledad.",
          en: "The Girl by the Window (1893): blue dusk and sliced moonlight turn a domestic room into a psychological portrait of solitude.",
        } as Bi,
      },
    ],
  },

  lab: {
    marcWork: "marc-molino",
    munchWork: "munch-grito",
    title: {
      es: "La mirada que <em>deforma</em>.",
      en: "The eye that <em>distorts</em>.",
    } as Bi,
    intro: {
      es: "Para el expresionista, una línea recta tranquila miente cuando el pecho tiembla. Ondula el espacio, sube el contraste hasta rozar la xilografía de Die Brücke y cambia el clima emocional de la obra.",
      en: "To an Expressionist, a calm straight line lies when the chest is trembling. Warp space into waves, push contrast toward a raw Die Brücke woodcut, and shift the emotional climate of the work.",
    } as Bi,
    labTitle: { es: "La mirada que deforma", en: "The eye that distorts" } as Bi,
    label: {
      es: "Laboratorio expresionista: distorsión ondulatoria, contraste xilográfico y clima emocional",
      en: "Expressionist lab: wave distortion, woodcut contrast and emotional climate",
    } as Bi,
    hint: {
      es: "Deforma el espacio · sube el contraste · cambia el clima",
      en: "Warp space · raise contrast · switch climate",
    } as Bi,
    warpLabel: { es: "Tensión y vértigo", en: "Tension & vertigo" } as Bi,
    warpCalm: { es: "Quieto", en: "Still" } as Bi,
    warpIntense: { es: "Temblor", en: "Tremor" } as Bi,
    woodcutLabel: { es: "Contraste xilográfico", en: "Woodcut contrast" } as Bi,
    moods: {
      original: { es: "Original", en: "Original" } as Bi,
      scream: { es: "Angustia · Munch", en: "Anguish · Munch" } as Bi,
      rider: { es: "Jinete Azul · Marc", en: "Blue Rider · Marc" } as Bi,
    },
    workSwitch: {
      marc: { es: "Marc · El molino", en: "Marc · The Mill" } as Bi,
      munch: { es: "Munch · El grito", en: "Munch · The Scream" } as Bi,
    },
  },

  legacy: {
    work: "munch-grito",
    title: {
      es: "Del lienzo al cine y la <em>herida</em> del siglo.",
      en: "From canvas to cinema and the <em>wound</em> of a century.",
    } as Bi,
    paragraphs: [
      {
        es: "La Primera Guerra Mundial partió en dos a la generación expresionista: Franz Marc y August Macke murieron en el frente antes de cumplir los treinta y seis años. Pero su lenguaje saltó de la pintura al cine mudo alemán —sombras torcidas, pasillos imposibles en El gabinete del doctor Caligari y Nosferatu— y marcó para siempre el terror, el cómic y el arte moderno.",
        en: "World War I tore the Expressionist generation in half: Franz Marc and August Macke died at the front before turning thirty-six. Yet their visual language leaped from painting into German silent cinema — slanted shadows and impossible corridors in The Cabinet of Dr. Caligari and Nosferatu — reshaping horror, comics and modern art forever.",
      },
      {
        es: "Mientras Alemania doblaba el espacio para sentir más hondo, en París Picasso y Braque lo estaban desmontando en facetas geométricas para verlo desde todos los ángulos a la vez: el Cubismo.",
        en: "While Germany bent space to feel more deeply, in Paris Picasso and Braque were dismantling it into geometric facets to see it from every angle at once: Cubism.",
      },
    ] as Bi[],
  },

  next: {
    title: {
      es: "De la emoción rota al <em>espacio</em> roto.",
      en: "From fractured emotion to <em>fractured space</em>.",
    } as Bi,
    text: {
      es: "La tercera parada de la Ruta 5 vuelve a París para desarmar los objetos en planos, cubos y puntos de vista simultáneos.",
      en: "The third stop of Route 5 returns to Paris to take objects apart into planes, cubes and simultaneous viewpoints.",
    } as Bi,
    stopLabel: { es: "Parada III · Ruta 5 · En preparación", en: "Stop III · Route 5 · In preparation" } as Bi,
    stopOpen: { es: "Parada III · Ruta 5", en: "Stop III · Route 5" } as Bi,
  },

  ticket: {
    title: { es: "Tu boleto de <em>esta sala</em>.", en: "Your ticket for <em>this room</em>." } as Bi,
    text: {
      es: "Segunda parada de la Ruta 5 completada. Te llevas la huella de Dresde y Múnich: sombra profunda, color eléctrico y una línea que no teme temblar.",
      en: "Second stop of Route 5 complete. You take home the mark of Dresden and Munich: deep shadow, electric colour and a line unafraid to tremble.",
    } as Bi,
    kicker: { es: "Ruta 5 · Parada II", en: "Route 5 · Stop II" } as Bi,
    line: {
      es: "No pintar el mundo como parece, sino como se siente.",
      en: "Painting the world not as it looks, but as it feels.",
    } as Bi,
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" } as Bi,
  },
};
