import type { MetadataRoute } from "next";
import { href, locales, routes, type Locale, type RouteKey } from "@/i18n/config";
import { movements } from "@/content/movements";
import { workOrder } from "@/lib/work-rooms";

const SITE = "https://museomundi.com";

/** Una entrada por página y por idioma, con su equivalente en el otro idioma. */
function entry(path: (lang: Locale) => string, priority: number): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, `${SITE}${path(l)}`]));
  return locales.map((lang) => ({
    url: `${SITE}${path(lang)}`,
    changeFrequency: "monthly" as const,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = (Object.keys(routes) as RouteKey[]).flatMap((key) => entry((l) => href(l, key), 0.8));
  const rooms = movements
    .filter((m) => m.status === "open")
    .flatMap((m) => entry((l) => `${href(l, "movements")}/${m.slug[l]}`, 0.7));
  const works = workOrder.flatMap((slug) => entry((l) => `${href(l, "works")}/${slug}`, 0.5));
  return [...entry((l) => href(l), 1), ...pages, ...rooms, ...works];
}
