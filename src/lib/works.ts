import data from "@/content/works.json";
import type { Locale } from "@/i18n/config";

export type Work = {
  slug: string;
  title: Record<Locale, string>;
  artist: Record<Locale, string | null>;
  date: Record<Locale, string>;
  museum: string;
  /** Solo en fotografías (Wikimedia Commons): autor de la foto. */
  photographer?: string;
  url: string;
  license: string;
  color: string;
  ratio: number;
  focus: string;
  sizes: { src: string; width: number; height: number }[];
};

const works = data as unknown as Record<string, Work>;

export function getWork(slug: string): Work {
  const work = works[slug];
  if (!work) throw new Error(`Obra desconocida: ${slug}. ¿Falta en content/works.source.json? Ejecuta pnpm works.`);
  return work;
}

/**
 * Nombre del museo o lugar en el idioma de la página. `museum` se guarda en español (o en el idioma propio del museo);
 * aquí se traducen al inglés las partes que no son nombres propios.
 */
const MUSEUM_EN: [string, string][] = [
  ["(foto: Wikimedia Commons)", "(photo: Wikimedia Commons)"],
  ["Réplica del Museo Anthropos, Brno", "Replica at the Anthropos Museum, Brno"],
  ["Catedral de Chartres", "Chartres Cathedral"],
  ["Basílica de San Vital, Rávena", "Basilica of San Vitale, Ravenna"],
  ["Santa Sofía, Estambul", "Hagia Sophia, Istanbul"],
  ["Museo del Tapiz de Bayeux", "Bayeux Tapestry Museum"],
];

export function museumName(w: Work, lang: Locale): string {
  if (lang === "es") return w.museum;
  return MUSEUM_EN.reduce((name, [es, en]) => name.replace(es, en), w.museum);
}

/** Datos de una obra para un laboratorio en el cliente (imagen, proporción, color de espera y crédito). */
export function labPainting(slug: string, lang: Locale) {
  const w = getWork(slug);
  const mid = w.sizes.find((s) => s.width >= 1280) ?? w.sizes[w.sizes.length - 1];
  return {
    src: mid.src,
    srcSet: w.sizes.map((s) => `${s.src} ${s.width}w`).join(", "),
    ratio: w.ratio,
    color: w.color,
    alt: `${w.title[lang]}, ${w.artist[lang] ?? ""}, ${w.date[lang]}`,
    credit: `${w.artist[lang]}, ${w.title[lang]}, ${w.date[lang]} · ${museumName(w, lang)}`,
  };
}
