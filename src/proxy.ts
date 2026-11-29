import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, routes, type Locale } from "@/i18n/config";

/** Elige ES o EN según el navegador; si no coincide ninguno, español. */
function preferredLocale(request: NextRequest) {
  const header = request.headers.get("accept-language") ?? "";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  return ranked.find((r) => hasLocale(r.lang))?.lang ?? defaultLocale;
}

/**
 * Las carpetas de app/[lang] usan el segmento en inglés (movements, artists…).
 * /es/movimientos se reescribe por dentro a /es/movements; un segmento en el idioma equivocado
 * (/es/movements, /en/movimientos) redirige al bueno.
 */
function localizeSegment(request: NextRequest, lang: Locale, segment: string, rest: string) {
  for (const key of Object.keys(routes) as (keyof typeof routes)[]) {
    const names = routes[key];
    const folder = names.en;
    if (segment === names[lang]) {
      if (segment === folder) return; // ya coincide con la carpeta
      const url = request.nextUrl.clone();
      url.pathname = `/${lang}/${folder}${rest}`;
      return NextResponse.rewrite(url);
    }
    if ((Object.values(names) as string[]).includes(segment)) {
      const url = request.nextUrl.clone();
      url.pathname = `/${lang}/${names[lang]}${rest}`;
      return NextResponse.redirect(url);
    }
  }
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, first, segment, ...more] = pathname.split("/");

  if (hasLocale(first)) {
    if (!segment) return;
    return localizeSegment(request, first, segment, more.length ? `/${more.join("/")}` : "");
  }

  request.nextUrl.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Todo menos los internos de Next, las obras y los archivos con extensión.
  matcher: ["/((?!_next|works|.*\\..*).*)"],
};
