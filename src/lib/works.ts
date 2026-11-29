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
