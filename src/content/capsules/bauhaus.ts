import type { Locale } from "@/i18n/config";

/** Cápsula de Abstracción y Bauhaus: 3 a 5 minutos de lectura, en orden. Mismo formato que las demás salas. */

type L = Record<Locale, string>;

export const bauhaus = {
  readingMinutes: 5,
  hero: {
    work: "kandinsky-improvisacion-30",
    line: { es: "Forma, color y nada más.", en: "Form, colour and nothing else." },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · De las casas a la abstracción: Murnau se disuelve en la Improvisación. */
  before: {
    title: { es: "El día en que el cuadro dejó de <em>representar</em>.", en: "The day painting stopped <em>depicting</em>." },
    from: "kandinsky-murnau",
    to: "kandinsky-improvisacion-30",
    paragraphs: [
      {
        es: "En 1909, Vasili Kandinsky pintaba casas en el pueblo alemán de Murnau con colores intensos, como los fauvistas. Cuatro años después, las casas se habían ido. Baja despacio y mira cómo desaparecen.",
        en: "In 1909, Vasily Kandinsky was painting houses in the German village of Murnau in intense colours, like the Fauves. Four years later, the houses were gone. Scroll slowly and watch them disappear.",
      },
      {
        es: "En su libro De lo espiritual en el arte (1911) defendía que el color y la forma emocionan por sí mismos, como la música, sin necesidad de contar nada. Aun así, en esta Improvisación de 1913 se cuelan dos cañones abajo a la derecha. Le escribió a su comprador en Chicago que eran el eco de las conversaciones sobre la guerra que se oían en todas partes.",
        en: "In his book On the Spiritual in Art (1911) he argued that colour and form move us by themselves, like music, with no need to tell a story. Even so, two cannons slip into the lower right of this 1913 Improvisation. He wrote to its buyer in Chicago that they echoed the talk of war that was heard everywhere.",
      },
    ] as L[],
  },

  /** Zoom anclado: Pintura con centro verde de Kandinsky — pintar como si fuera música. */
  zoom: {
    title: {
      es: "Pintar como si fuera <em>música</em>.",
      en: "Painting as if it were <em>music</em>.",
    },
    work: "kandinsky-verde",
    zoomFocus: "52% 48%",
    paragraphs: [
      {
        es: "En Pintura con centro verde (1913), Vasili Kandinsky construye una escena entera sin un solo objeto reconocible: líneas negras que tensan el espacio, manchas de color que chocan y un núcleo verde que lo sostiene todo.",
        en: "In Painting with Green Center (1913), Vasily Kandinsky builds an entire scene without a single recognisable object: black lines tightening the space, bursts of colour colliding and a green core holding it all together.",
      },
      {
        es: "Kandinsky comparaba el color con el teclado de un piano y el ojo con el martillo que hace sonar las cuerdas. Años después llevó esas mismas ideas a las aulas de la Bauhaus, donde enseñó a toda una generación a pensar en punto, línea y plano.",
        en: "Kandinsky compared colour to a piano keyboard and the eye to the hammer striking the strings. Years later he brought those same ideas into the Bauhaus classrooms, teaching a generation to think in point, line and plane.",
      },
    ] as L[],
  },

  /** II · Mondrian: del árbol a la retícula, paso a paso con el scroll. */
  mondrian: {
    title: { es: "Del árbol a la <em>retícula</em>.", en: "From the tree to the <em>grid</em>." },
    intro: {
      es: "Piet Mondrian tardó veinte años en quitar del cuadro todo lo que no fuera esencial. En 1917 fundó con otros artistas holandeses el grupo De Stijl, «el estilo».",
      en: "Piet Mondrian spent twenty years removing from the painting everything that was not essential. In 1917, with other Dutch artists, he founded the group De Stijl, “the style”.",
    },
    steps: [
      {
        work: "mondrian-granja",
        title: { es: "Una granja que se refleja", en: "A farm in its reflection" },
        text: {
          es: "Empezó pintando el campo holandés: árboles, agua quieta, una casa. Ya le interesaban las verticales de los troncos y la línea del horizonte.",
          en: "He began by painting the Dutch countryside: trees, still water, a house. He was already drawn to the verticals of the trunks and the line of the horizon.",
        },
      },
      {
        work: "mondrian-rombo",
        title: { es: "Solo líneas rectas", en: "Only straight lines" },
        text: {
          es: "En 1921 ya no queda paisaje: líneas negras, horizontales y verticales, y los tres colores primarios. Gira el cuadro como un rombo y las líneas parecen seguir más allá del marco.",
          en: "By 1921 no landscape is left: black lines, horizontal and vertical, and the three primary colours. He turns the canvas into a diamond, and the lines seem to carry on beyond the frame.",
        },
      },
      {
        work: "mondrian-gris-rojo",
        title: { es: "Equilibrio", en: "Balance" },
        text: {
          es: "En 1935 basta un rectángulo rojo para equilibrar una tela entera. No es simetría: es un peso que contrarresta a otro, como en una balanza.",
          en: "By 1935 a single red rectangle is enough to balance a whole canvas. It is not symmetry: it is one weight offsetting another, like on a scale.",
        },
      },
    ] as { work: string; title: L; text: L }[],
  },

  /** III · El laboratorio de la retícula. */
  lab: {
    title: { es: "Compón como <em>Mondrian</em>.", en: "Compose like <em>Mondrian</em>." },
    intro: {
      es: "Tres colores primarios, blanco, negro y líneas rectas. Con eso basta. Divide la tela, pinta los rectángulos y busca el equilibrio: ¿cuánto rojo hace falta para que un lado no pese más que el otro?",
      en: "Three primary colours, white, black and straight lines. That is all you need. Divide the canvas, paint the rectangles and look for balance: how much red does it take so one side does not outweigh the other?",
    },
    labTitle: { es: "La retícula", en: "The grid" },
    label: { es: "Laboratorio: una composición de rectángulos al estilo de Mondrian", en: "Lab: a composition of rectangles in Mondrian’s style" },
    hint: {
      es: "Elige una herramienta y toca un rectángulo. Con el teclado: Tab para moverte, Enter para aplicar.",
      en: "Pick a tool and tap a rectangle. With the keyboard: Tab to move, Enter to apply.",
    },
    tools: { es: "Herramienta", en: "Tool" },
    split: { es: "Dividir", en: "Divide" },
    colors: {
      red: { es: "Rojo", en: "Red" },
      yellow: { es: "Amarillo", en: "Yellow" },
      blue: { es: "Azul", en: "Blue" },
      white: { es: "Blanco", en: "White" },
      black: { es: "Negro", en: "Black" },
    },
    reset: { es: "Empezar de nuevo", en: "Start again" },
    cell: { es: "Rectángulo", en: "Rectangle" },
  },

  /** IV · La escuela: el cuestionario de Kandinsky. */
  school: {
    title: { es: "Una escuela para todo lo que se <em>hace</em>.", en: "A school for everything that is <em>made</em>." },
    paragraphs: [
      {
        es: "En 1919, el arquitecto Walter Gropius fundó en Weimar la Bauhaus, «casa de la construcción». Quería borrar la frontera entre artistas y artesanos: pintores, tejedoras, carpinteros y arquitectos aprendían en los mismos talleres.",
        en: "In 1919, the architect Walter Gropius founded the Bauhaus, “house of building”, in Weimar. He wanted to erase the line between artists and craftspeople: painters, weavers, carpenters and architects learned in the same workshops.",
      },
      {
        es: "Kandinsky enseñaba allí. En 1923 repartió un cuestionario: une el triángulo, el cuadrado y el círculo con el amarillo, el rojo y el azul. Su respuesta era esta, y la Bauhaus la convirtió casi en un emblema.",
        en: "Kandinsky taught there. In 1923 he handed out a questionnaire: match the triangle, the square and the circle with yellow, red and blue. This was his answer, and the Bauhaus turned it into something like an emblem.",
      },
    ] as L[],
    shapes: { triangle: { es: "Triángulo", en: "Triangle" }, square: { es: "Cuadrado", en: "Square" }, circle: { es: "Círculo", en: "Circle" } },
    shapesLabel: {
      es: "El cuestionario de Kandinsky: triángulo amarillo, cuadrado rojo, círculo azul",
      en: "Kandinsky’s questionnaire: yellow triangle, red square, blue circle",
    },
  },

  /** V · Dessau: el edificio y las personas. */
  dessau: {
    title: { es: "Vidrio, acero y una <em>azotea</em>.", en: "Glass, steel and a <em>rooftop</em>." },
    paragraphs: [
      {
        es: "En 1925 la escuela se mudó a Dessau, a un edificio que diseñó el propio Gropius: un muro de vidrio que deja ver la estructura por dentro. Sin adornos: la forma sigue a la función.",
        en: "In 1925 the school moved to Dessau, into a building designed by Gropius himself: a wall of glass that shows the structure inside. No ornament: form follows function.",
      },
      {
        es: "En la azotea, en 1926: Marcel Breuer, que diseñaba sillas de tubo de acero; Gunta Stölzl, que dirigió el taller de tejido y fue la primera mujer maestra de la escuela; Oskar Schlemmer, Kandinsky y Gropius.",
        en: "On the roof, in 1926: Marcel Breuer, who designed tubular steel chairs; Gunta Stölzl, who ran the weaving workshop and became the school’s first woman master; Oskar Schlemmer, Kandinsky and Gropius.",
      },
      {
        es: "Los nazis la cerraron en 1933. Sus maestros emigraron y llevaron sus ideas por el mundo: en 1937, László Moholy-Nagy abrió la Nueva Bauhaus en Chicago. Tu silla, tu lámpara o la letra de esta página le deben algo.",
        en: "The Nazis shut it down in 1933. Its masters emigrated and carried its ideas around the world: in 1937, László Moholy-Nagy opened the New Bauhaus in Chicago. Your chair, your lamp or the lettering on this page owe it something.",
      },
    ] as L[],
  },

  /** VI · Fin de la ruta. */
  next: {
    title: { es: "Fin de la ruta, no del <em>museo</em>.", en: "The end of the route, not of the <em>museum</em>." },
    text: {
      es: "Has recorrido cinco salas y cinco siglos. Quedan muchas más por abrir: el Dadá, el Surrealismo, el arte de hoy. Mientras tanto, el índice de movimientos tiene toda la historia, de las cuevas hasta aquí.",
      en: "You have walked through five rooms and five centuries. Many more are still to open: Dada, Surrealism, the art of today. Meanwhile, the index of movements holds the whole story, from the caves to here.",
    },
    doorLabel: { es: "Volver al índice", en: "Back to the index" },
    doorName: { es: "Todos los movimientos", en: "All movements" },
    doorLine: { es: "De la Prehistoria al siglo XX.", en: "From prehistory to the twentieth century." },
  },

  /** VII · El ticket. */
  ticket: {
    title: { es: "Has recorrido la sala de <em>Abstracción y Bauhaus</em>.", en: "You have walked through the <em>Abstraction & Bauhaus</em> room." },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala de Abstracción y Bauhaus", en: "Abstraction & Bauhaus room" },
    line: { es: "Forma, color y nada más.", en: "Form, colour and nothing else." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
