import type { Locale } from "@/i18n/config";

/** Cápsula del arte rupestre: 3 a 5 minutos de lectura, en orden. Primera sala de la segunda ruta. */

type L = Record<Locale, string>;

export const rupestre = {
  readingMinutes: 5,
  hero: {
    work: "cueva-manos",
    line: { es: "La primera firma: una mano.", en: "The first signature: a hand." },
    back: { es: "Todos los movimientos", en: "All movements" },
    reading: { es: "min de lectura", en: "min read" },
  },

  /** I · La primera firma: las manos de la Patagonia. */
  hands: {
    title: { es: "Antes de escribir, <em>pintamos</em>.", en: "Before we wrote, we <em>painted</em>." },
    work: "cueva-manos-pared",
    /** Una mano blanca, nítida, a la izquierda de la pared: allí termina el zoom. */
    zoomFocus: "21% 38%",
    paragraphs: [
      {
        es: "En la Cueva de las Manos, junto al río Pinturas, en la Patagonia argentina, cientos de manos cubren la roca. Las pintaron grupos de cazadores-recolectores hace entre 13 000 y 9000 años, y siguen ahí.",
        en: "In the Cave of the Hands, by the Pinturas River in Argentine Patagonia, hundreds of hands cover the rock. Groups of hunter-gatherers painted them between 13,000 and 9,000 years ago, and they are still there.",
      },
      {
        es: "No están dibujadas: son negativos. Se apoyaba la mano en la pared y se soplaba pigmento alrededor, con la boca o con un tubo de hueso. Casi todas son manos izquierdas: con la derecha se sostenía el tubo.",
        en: "They are not drawn: they are negatives. A hand was pressed against the wall and pigment was blown around it, by mouth or through a bone tube. Almost all of them are left hands: the right one held the tube.",
      },
    ] as L[],
  },

  /** III · A la luz de la antorcha: Lascaux se ilumina con el scroll. */
  torch: {
    title: { es: "Pintado para verse a la luz del <em>fuego</em>.", en: "Painted to be seen by <em>firelight</em>." },
    work: "lascaux-uros",
    paragraphs: [
      {
        es: "En 1940, cuatro adolescentes que buscaban a su perro entraron por un agujero en el sur de Francia y encontraron Lascaux: cerca de seiscientas pinturas de caballos, uros y ciervos de hace unos 17 000 años.",
        en: "In 1940, four teenagers looking for their dog crawled through a hole in southern France and found Lascaux: some six hundred paintings of horses, aurochs and deer from about 17,000 years ago.",
      },
      {
        es: "Nadie las veía a la luz del día. Se miraban con lámparas de grasa animal, y la llama temblaba sobre la roca. Algunos investigadores piensan que esa luz hacía que los animales parecieran moverse.",
        en: "No one saw them by daylight. They were viewed by lamps burning animal fat, and the flame flickered over the rock. Some researchers think that light made the animals seem to move.",
      },
      {
        es: "La cueva se cerró al público en 1963: el aliento de miles de visitantes la estaba dañando. Hoy se visitan réplicas exactas, como la de esta foto, hecha en un museo de Brno.",
        en: "The cave was closed to the public in 1963: the breath of thousands of visitors was damaging it. Today people visit exact replicas, like the one in this photograph, made in a museum in Brno.",
      },
    ] as L[],
  },

  /** IV · Altamira: nadie les creyó. */
  altamira: {
    title: { es: "«¡Mira, papá, <em>bueyes</em>!»", en: "“Look, Papa, <em>oxen</em>!”" },
    work: "altamira-bisonte",
    paragraphs: [
      {
        es: "En 1879, en Altamira (Cantabria), Marcelino Sanz de Sautuola excavaba el suelo de una cueva. Su hija María, de ocho años, levantó la vista y vio el techo cubierto de bisontes rojos y negros.",
        en: "In 1879, at Altamira in Cantabria, Marcelino Sanz de Sautuola was digging in the floor of a cave. His eight-year-old daughter María looked up and saw the ceiling covered in red and black bison.",
      },
      {
        es: "Los expertos de la época dijeron que era una falsificación: nadie creía que gente de hace miles de años pudiera pintar así. Sautuola murió sin que le dieran la razón. En 1902, el prehistoriador Émile Cartailhac publicó un artículo titulado «Mea culpa de un escéptico».",
        en: "The experts of the time called it a fake: no one believed that people from thousands of years ago could paint like that. Sautuola died without being proved right. In 1902, the prehistorian Émile Cartailhac published an article titled “Mea culpa of a sceptic”.",
      },
    ] as L[],
    palette: {
      label: { es: "La paleta del Paleolítico: cuatro minerales molidos y mezclados con agua o grasa", en: "The Palaeolithic palette: four ground minerals mixed with water or fat" },
      items: [
        { color: "#9b2f1d", name: { es: "Hematites", en: "Hematite" }, note: { es: "óxido de hierro: el rojo", en: "iron oxide: the red" } },
        { color: "#c98a2e", name: { es: "Ocre", en: "Ochre" }, note: { es: "arcilla con hierro: amarillos y marrones", en: "iron-rich clay: yellows and browns" } },
        { color: "#1d1712", name: { es: "Carbón y manganeso", en: "Charcoal and manganese" }, note: { es: "el negro de los contornos", en: "the black of the outlines" } },
        { color: "#e8dcc6", name: { es: "Caolín", en: "Kaolin" }, note: { es: "arcilla blanca", en: "white clay" } },
      ],
    },
  },

  /** El laboratorio: la antorcha sobre el bisonte de Altamira. */
  lab: {
    title: { es: "Mira el bisonte con una <em>llama</em>.", en: "Look at the bison by <em>flame</em>." },
    intro: {
      es: "En Altamira, muchos bisontes están pintados sobre bultos naturales del techo: la roca ya les daba el lomo y la panza. Acerca la llama y muévela despacio, desde un lado: con esa luz baja y temblorosa, el animal toma volumen, como lo veían ellos.",
      en: "At Altamira, many bison are painted over natural bulges in the ceiling: the rock already gave them their back and belly. Bring the flame close and move it slowly, from one side: in that low, flickering light the animal gains volume, as they saw it.",
    },
    labTitle: { es: "La antorcha", en: "The torch" },
    label: { es: "Laboratorio: el bisonte de Altamira iluminado por una llama", en: "Lab: the Altamira bison lit by a flame" },
    hint: {
      es: "Mueve la llama con el puntero, el dedo o las flechas del teclado. El control cambia hasta dónde llega su luz.",
      en: "Move the flame with your pointer, finger or arrow keys. The slider changes how far its light reaches.",
    },
    reach: { es: "Alcance de la llama", en: "Flame reach" },
  },

  /** V · Chauvet: maestros desde el principio. */
  chauvet: {
    title: { es: "Maestros desde el <em>principio</em>.", en: "Masters from the <em>very start</em>." },
    paragraphs: [
      {
        es: "En 1994 apareció en Francia la cueva Chauvet, con pinturas de hace más de 30 000 años: el doble de antiguas que Lascaux. Y no son torpes. Raspaban la pared para alisarla, difuminaban el carbón con los dedos para dar volumen y superponían cabezas para crear profundidad.",
        en: "In 1994 the Chauvet cave came to light in France, with paintings more than 30,000 years old: twice as old as Lascaux. And they are not clumsy. The painters scraped the wall smooth, smudged charcoal with their fingers to model volume and overlapped heads to create depth.",
      },
      {
        es: "Desde entonces se han encontrado imágenes todavía más antiguas, como un cerdo pintado en una cueva de Sulawesi, en Indonesia, hace al menos 45 000 años. Pintar es casi tan antiguo como nosotros.",
        en: "Since then even older images have been found, like a pig painted in a cave on Sulawesi, in Indonesia, at least 45,000 years ago. Painting is almost as old as we are.",
      },
    ] as L[],
    works: ["chauvet-leones", "chauvet-caballos"],
  },

  /** VI · Lo que viene. */
  next: {
    title: { es: "Lo que viene <em>después</em>.", en: "What comes <em>next</em>." },
    text: {
      es: "Miles de años más tarde, junto al Nilo, la pintura dejará la cueva para cubrir templos y tumbas, con reglas tan estrictas que durarán tres milenios. Esa es la próxima sala de esta ruta.",
      en: "Thousands of years later, by the Nile, painting will leave the cave to cover temples and tombs, with rules so strict they will last three millennia. That is the next room on this route.",
    },
    stopLabel: { es: "Próxima parada, en preparación", en: "Next stop, in preparation" },
    stopOpen: { es: "Siguiente parada de la ruta", en: "Next stop on the route" },
  },

  /** VII · El ticket. */
  ticket: {
    title: { es: "Has recorrido la sala del <em>arte rupestre</em>.", en: "You have walked through the <em>cave art</em> room." },
    text: {
      es: "El museo te sella la entrada. Queda guardada en este navegador, sin cuentas ni correos.",
      en: "The museum stamps your ticket. It stays saved in this browser, with no accounts and no emails.",
    },
    kicker: { es: "Sala del arte rupestre", en: "Cave art room" },
    line: { es: "La primera firma: una mano.", en: "The first signature: a hand." },
    saved: { es: "Guardado en tu recorrido", en: "Saved to your journey" },
  },
};
