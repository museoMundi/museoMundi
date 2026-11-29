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
    credit: `${w.artist[lang]}, ${w.title[lang]}, ${w.date[lang]} · ${w.museum}`,
  };
}
