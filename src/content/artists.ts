import type { Locale } from "@/i18n/config";

/** Artistas del museo: quiénes son, en qué movimiento se cuentan y qué obras suyas hay. */

type L = Record<Locale, string>;

export type Artist = {
  id: string;
  name: string;
  /** Años de vida, tal como se escriben en cada idioma. */
  life: L;
  movement: string;
  line: L;
  works: string[];
};

const A = (es: string, en: string): L => ({ es, en });

export const artists: Artist[] = [
  { id: "duccio", name: "Duccio di Buoninsegna", life: A("c. 1255 – 1319", "c. 1255 – 1319"), movement: "gotico", works: ["duccio-madonna"],
    line: A("Pintó en Siena sobre fondo de oro y le dio a la Virgen un gesto humano.", "Painted in Siena on a gold ground and gave the Virgin a human gesture.") },
  { id: "carnevale", name: "Fra Carnevale", life: A("c. 1420 – 1484", "c. 1420 – 1484"), movement: "renacimiento", works: ["carnevale-nacimiento"],
    line: A("Fraile y pintor de Urbino: llenó sus escenas sagradas de arquitectura a la antigua.", "Friar and painter in Urbino: he filled his sacred scenes with classical architecture.") },
  { id: "bruegel", name: "Pieter Bruegel el Viejo", life: A("c. 1525 – 1569", "c. 1525 – 1569"), movement: "renacimiento", works: ["bruegel-segadores"],
    line: A("Pintó a los campesinos de Flandes y el paso de las estaciones.", "Painted the peasants of Flanders and the turning of the seasons.") },
  { id: "bronzino", name: "Bronzino", life: A("1503 – 1572", "1503 – 1572"), movement: "manierismo", works: ["bronzino-joven"],
    line: A("Retratos fríos y elegantes para la corte de los Médici en Florencia.", "Cool, elegant portraits for the Medici court in Florence.") },
  { id: "caravaggio", name: "Caravaggio", life: A("1571 – 1610", "1571 – 1610"), movement: "barroco", works: ["caravaggio-musicos"],
    line: A("Sacó a sus figuras de la oscuridad con una luz violenta, como un foco.", "Pulled his figures out of the dark with a harsh light, like a spotlight.") },
  { id: "latour", name: "Georges de La Tour", life: A("1593 – 1652", "1593 – 1652"), movement: "barroco", works: ["la-tour-magdalena"],
    line: A("Escenas quietas iluminadas por una sola vela.", "Still scenes lit by a single candle.") },
  { id: "heda", name: "Willem Claesz Heda", life: A("c. 1594 – 1680", "c. 1594 – 1680"), movement: "barroco", works: ["heda-bodegon"],
    line: A("Bodegones casi monocromos: plata, cristal y restos de una comida.", "Almost monochrome still lifes: silver, glass and the remains of a meal.") },
  { id: "velazquez", name: "Diego Velázquez", life: A("1599 – 1660", "1599 – 1660"), movement: "barroco", works: ["velazquez-pareja"],
    line: A("Pintor de la corte de Felipe IV. Su retrato de Juan de Pareja asombró a Roma en 1650.", "Court painter to Philip IV. His portrait of Juan de Pareja amazed Rome in 1650.") },
  { id: "rembrandt", name: "Rembrandt", life: A("1606 – 1669", "1606 – 1669"), movement: "barroco", works: ["rembrandt-aristoteles"],
    line: A("Retratos en los que la luz parece salir de dentro de las personas.", "Portraits in which the light seems to come from within the sitters.") },
  { id: "vermeer", name: "Johannes Vermeer", life: A("1632 – 1675", "1632 – 1675"), movement: "barroco", works: ["vermeer-jarra"],
    line: A("Unas treinta y cinco obras, casi todas en una habitación de Delft con luz de ventana.", "About thirty-five works, nearly all set in a room in Delft lit by a window.") },
  { id: "hokusai", name: "Katsushika Hokusai", life: A("1760 – 1849", "1760 – 1849"), movement: "ukiyoe", works: ["hokusai-ola"],
    line: A("Su Gran ola dio la vuelta al mundo e inspiró a los impresionistas.", "His Great Wave travelled the world and inspired the Impressionists.") },
  { id: "fragonard", name: "Jean-Honoré Fragonard", life: A("1732 – 1806", "1732 – 1806"), movement: "rococo", works: ["fragonard-carta"],
    line: A("Escenas galantes y ligeras, pintadas con pincelada rápida.", "Light, flirtatious scenes painted with a quick brush.") },
  { id: "david", name: "Jacques-Louis David", life: A("1748 – 1825", "1748 – 1825"), movement: "neoclasicismo", works: ["david-socrates"],
    line: A("Pintura severa y heroica, inspirada en la Antigüedad.", "Severe, heroic painting inspired by antiquity.") },
  { id: "turner", name: "J. M. W. Turner", life: A("1775 – 1851", "1775 – 1851"), movement: "romanticismo", works: ["turner-barcas"],
    line: A("Disolvió barcos y tormentas en luz y niebla.", "Dissolved ships and storms into light and mist.") },
  { id: "courbet", name: "Gustave Courbet", life: A("1819 – 1877", "1819 – 1877"), movement: "realismo", works: ["courbet-loro"],
    line: A("Pintó solo lo que veía: gente común, al tamaño de los cuadros de historia.", "Painted only what he saw: ordinary people, at the scale of history paintings.") },
  { id: "monet", name: "Claude Monet", life: A("1840 – 1926", "1840 – 1926"), movement: "impresionismo",
    works: ["monet-impresion", "monet-almiares", "monet-tren", "monet-nenufares"],
    line: A("Pintó la misma escena a distintas horas para atrapar la luz.", "Painted the same scene at different hours to catch the light.") },
  { id: "renoir", name: "Pierre-Auguste Renoir", life: A("1841 – 1919", "1841 – 1919"), movement: "impresionismo", works: ["renoir-remeros"],
    line: A("La alegría del ocio: bailes, comidas y luz entre los árboles.", "The joy of leisure: dances, meals and light through the trees.") },
  { id: "morisot", name: "Berthe Morisot", life: A("1841 – 1895", "1841 – 1895"), movement: "impresionismo", works: ["morisot-tocador"],
    line: A("La única mujer en la primera exposición impresionista, en 1874.", "The only woman in the first Impressionist exhibition, in 1874.") },
  { id: "caillebotte", name: "Gustave Caillebotte", life: A("1848 – 1894", "1848 – 1894"), movement: "impresionismo", works: ["caillebotte-lluvia"],
    line: A("Pintó el París nuevo de los bulevares y compró los cuadros de sus amigos.", "Painted the new Paris of the boulevards and bought his friends' paintings.") },
  { id: "moreau", name: "Gustave Moreau", life: A("1826 – 1898", "1826 – 1898"), movement: "simbolismo", works: ["moreau-edipo"],
    line: A("Mitos y sueños pintados como joyas.", "Myths and dreams painted like jewels.") },
  { id: "cezanne", name: "Paul Cézanne", life: A("1839 – 1906", "1839 – 1906"), movement: "postimpresionismo", works: ["cezanne-manzanas"],
    line: A("Buscó la estructura geométrica debajo de las cosas.", "Looked for the geometric structure beneath things.") },
  { id: "gauguin", name: "Paul Gauguin", life: A("1848 – 1903", "1848 – 1903"), movement: "postimpresionismo", works: ["gauguin-mahana"],
    line: A("Colores planos y un paraíso imaginado en Tahití.", "Flat colours and a paradise imagined in Tahiti.") },
  { id: "vangogh", name: "Vincent van Gogh", life: A("1853 – 1890", "1853 – 1890"), movement: "postimpresionismo", works: ["van-gogh-autorretrato", "van-gogh-trigal"],
    line: A("Usó el color y la pincelada para expresar lo que sentía.", "Used colour and brushwork to express what he felt.") },
  { id: "seurat", name: "Georges Seurat", life: A("1859 – 1891", "1859 – 1891"), movement: "postimpresionismo", works: ["seurat-grande-jatte"],
    line: A("Construyó sus cuadros con puntos de color puro.", "Built his paintings out of dots of pure colour.") },
  { id: "mucha", name: "Alfons Mucha", life: A("1860 – 1939", "1860 – 1939"), movement: "artnouveau", works: ["mucha-zodiaco"],
    line: A("Carteles de mujeres entre curvas y flores que definieron el Art Nouveau.", "Posters of women among curves and flowers that defined Art Nouveau.") },
  { id: "marc", name: "Franz Marc", life: A("1880 – 1916", "1880 – 1916"), movement: "expresionismo", works: ["marc-molino"],
    line: A("Animales de colores simbólicos. Murió en la Primera Guerra Mundial.", "Animals in symbolic colours. He died in the First World War.") },
  { id: "kandinsky", name: "Vasili Kandinsky", life: A("1866 – 1944", "1866 – 1944"), movement: "bauhaus", works: ["kandinsky-murnau", "kandinsky-improvisacion-30", "kandinsky-verde"],
    line: A("Uno de los primeros en pintar cuadros sin objetos, como si fueran música.", "One of the first to paint pictures without objects, as if they were music.") },
  { id: "mondrian", name: "Piet Mondrian", life: A("1872 – 1944", "1872 – 1944"), movement: "bauhaus", works: ["mondrian-granja", "mondrian-rombo", "mondrian-gris-rojo"],
    line: A("Redujo la pintura a líneas rectas y colores primarios.", "Reduced painting to straight lines and primary colours.") },
];
