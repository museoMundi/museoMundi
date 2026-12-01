import type { Locale } from "@/i18n/config";

/**
 * Cápsula de Olmeca y maya: 4 o 5 minutos de lectura, en orden.
 * La idea: de la piedra verde olmeca a los glifos y vasos cilíndricos mayas, que envolvían escenas enteras
 * alrededor del barro y se leían girándolos en las manos. Obras del Met y del AIC (dominio público / CC0).
 */
type L = Record<Locale, string>;

export const olmecamaya = {
  readingMinutes: 5,
  hero: {
    work: "olmeca-rostro",
    line: {
      es: "Piedra verde, glifos y vasos que se leen girándolos en las manos.",
      en: "Greenstone, glyphs and vessels meant to be read by turning them in your hands.",
    },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · De dónde viene: los olmecas y la piedra verde. */
  before: {
    title: { es: "Antes de los mayas, la piedra <em>verde</em>.", en: "Before the Maya, green <em>stone</em>." },
    paragraphs: [
      {
        es: "Entre el 1500 y el 400 a. C., junto a la costa del golfo de México, los olmecas tallaron cabezas colosales de basalto y figuras pequeñas en jadeíta y serpentina. Para ellos, la piedra verde valía más que el oro: era el color del agua, del maíz tierno y de la vida.",
        en: "Between 1500 and 400 BC, along the Gulf Coast of Mexico, the Olmec carved colossal basalt heads and small figures in jadeite and serpentine. To them, green stone was worth more than gold: it was the colour of water, young maize and life.",
      },
      {
        es: "Sin herramientas de metal, pulían estas piedras durísimas con arena, agua y paciencia. Fíjate en las bocas caídas, las frentes hendidas y las figuras a medio camino entre persona y ave rapaz: muchos símbolos y ritos de la América antigua empezaron aquí.",
        en: "Without metal tools, they polished these hard stones with sand, water and patience. Look at the downturned mouths, the cleft brows and the figure halfway between human and bird of prey: many symbols and rituals of ancient Mesoamerica began here.",
      },
    ] as L[],
    works: ["olmeca-sentado", "olmeca-mascara", "olmeca-aguila"],
  },

  /** II · Zoom anclado: el relieve firmado por Chakalte’. */
  zoom: {
    title: { es: "Un escultor que firmó en <em>piedra</em>.", en: "A sculptor who signed in <em>stone</em>." },
    work: "maya-relieve-chakalte",
    zoomFocus: "62% 26%",
    paragraphs: [
      {
        es: "Casi todo el arte antiguo es anónimo, pero en las cortes mayas los escribas y escultores eran nobles respetados. En el año 770, un tallador llamado Chakalte’ dejó su nombre grabado en esta losa de piedra caliza, que aún conserva restos de pigmento rojo.",
        en: "Almost all ancient art is anonymous, but at Maya courts scribes and sculptors were respected nobles. In the year 770, a carver named Chakalte’ left his name incised on this limestone panel, which still keeps traces of red pigment.",
      },
      {
        es: "El gobernante sentado en su trono recibe a dos cortesanos que le presentan un tocado, bajo bloques de jeroglíficos tallados arriba. No eran adornos: los mayas crearon la escritura más completa de la América antigua, capaz de fijar fechas, nombres y discursos.",
        en: "The enthroned ruler receives two courtiers presenting a headdress, beneath blocks of hieroglyphs carved above. They were not ornament: the Maya developed the fullest writing system of the ancient Americas, able to record dates, names and speech.",
      },
    ] as L[],
  },

  /** III · La corte pintada y tallada: madera y cerámica. */
  court: {
    title: { es: "Historias que caben en las <em>manos</em>.", en: "Stories held in your <em>hands</em>." },
    wood: "maya-espejo",
    vessel: "maya-vaso-kawiil",
    paragraphs: [
      {
        es: "El arte maya no era solo piedra monumental. En los palacios se tallaba madera —como este portador de espejo, una de las rarísimas tallas que sobrevivieron a la selva húmeda— y se servía cacao espumoso en vasos cilíndricos pintados.",
        en: "Maya art was not only monumental stone. In palaces, artists carved wood—like this mirror-bearer, one of the very few wooden sculptures to survive the humid rainforest—and served frothy cacao in finely painted cylindrical vessels.",
      },
      {
        es: "Alrededor del barro corrían escenas enteras de dioses y cortesanos, coronadas por una banda de glifos que decía de quién era el vaso y qué contenía. Para ver la historia completa había que sostenerlo e ir girándolo.",
        en: "Whole scenes of gods and courtiers wrapped around the clay, crowned by a band of glyphs naming the vessel’s owner and what it held. To read the entire story, you had to hold the cup and turn it.",
      },
    ] as L[],
  },

  /** El laboratorio: desenrollar un vaso cilíndrico maya. */
  lab: {
    title: { es: "Girar el vaso para leer la <em>escena</em>.", en: "Turn the vessel to read the <em>scene</em>." },
    intro: {
      es: "Un vaso cilíndrico maya nunca se ve entero de una vez: la pintura da la vuelta completa al barro. Para estudiarlo, los arqueólogos lo fotografían mientras gira y obtienen una imagen plana llamada «despliegue». Gira este vaso estilo códice (600–800) y sigue la escena extendida.",
      en: "A Maya cylindrical vessel can never be seen all at once: the painting wraps all the way around the clay. To study it, archaeologists photograph the vase as it turns to produce a flat “rollout”. Spin this codex-style vessel (600–800) and follow the scene laid flat.",
    },
    labTitle: { es: "El vaso desplegado", en: "The unrolled vase" },
    label: {
      es: "Laboratorio: girar un vaso cilíndrico maya y ver su fotografía desplegada",
      en: "Lab: rotating a Maya cylindrical vessel and viewing its rollout photograph",
    },
    hint: {
      es: "Arrastra el vaso o la banda extendida, o usa las flechas del teclado para dar la vuelta completa.",
      en: "Drag the vessel or the unrolled strip, or use the arrow keys to turn it all the way around.",
    },
    vesselLabel: { es: "Vaso cilíndrico", en: "Cylindrical vessel" },
    rolloutLabel: { es: "Escena desplegada (360°)", en: "Unrolled scene (360°)" },
    angleLabel: { es: "Giro", en: "Rotation" },
    reset: { es: "Volver al inicio", en: "Back to start" },
  },

  /** Lo que viene. */
  next: {
    title: { es: "Al otro lado del mar, el <em>mármol</em>.", en: "Across the ocean, <em>marble</em>." },
    text: {
      es: "Mientras los olmecas pulían jadeíta en el golfo de México, al otro lado del Atlántico los escultores griegos empezaban a tallar figuras de piedra a escala humana.",
      en: "While Olmec carvers polished jadeite on the Gulf Coast of Mexico, across the Atlantic Greek sculptors were beginning to carve human-scale stone figures.",
    },
    stopLabel: { es: "Próxima sala, en preparación", en: "Next room, in preparation" },
    stopOpen: { es: "Siguiente sala", en: "Next room" },
  },

  /** El ticket. */
  ticket: {
    title: { es: "Has recorrido la sala de <em>Olmeca y maya</em>.", en: "You have walked through the <em>Olmec & Maya</em> room." },
    text: {
      es: "El museo te sella la entrada, como un glifo en piedra caliza. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket, like a glyph in limestone. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala Olmeca y maya", en: "Olmec & Maya room" },
    line: { es: "Jadeíta, glifos y barro pintado.", en: "Jadeite, glyphs and painted clay." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
