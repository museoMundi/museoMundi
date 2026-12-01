export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Segmentos de ruta traducidos: /es/movimientos ↔ /en/movements */
export const routes = {
  movements: { es: "movimientos", en: "movements" },
  artists: { es: "artistas", en: "artists" },
  works: { es: "obras", en: "works" },
  journey: { es: "recorrido", en: "journey" },
  about: { es: "nosotros", en: "about" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

export const href = (lang: Locale, key?: RouteKey) =>
  key ? `/${lang}/${routes[key][lang]}` : `/${lang}`;
