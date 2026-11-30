import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getWork, museumName } from "@/lib/works";

/**
 * Contenido de la 404 («Esta sala está vacía»). Se generan los dos idiomas y el CSS de not-found.css
 * muestra solo el de <html lang>: dentro de /[lang] lo pone el layout; en la 404 global, un script según la URL.
 */
const T: Record<Locale, { title: [string, string]; lead: string; primary: { label: string; href: string }; home: string }> = {
  es: {
    title: ["Esta sala está ", "vacía"],
    lead: "La dirección no lleva a ninguna sala del museo. Puede que el enlace esté mal copiado o que la sala haya cambiado de nombre.",
    primary: { label: "Ver todas las salas", href: "/es/movimientos" },
    home: "/es",
  },
  en: {
    title: ["This room is ", "empty"],
    lead: "This address doesn’t lead to any room in the museum. The link may be mistyped, or the room may have a new name.",
    primary: { label: "See every room", href: "/en/movements" },
    home: "/en",
  },
};

// La ciudad ideal: una plaza perfecta y sin nadie, como una sala que no existe.
const ROOM = "ciudad-ideal";
const LANGS = ["es", "en"] as const;

export function EmptyRoom() {
  const w = getWork(ROOM);
  const img = w.sizes[w.sizes.length - 1];
  return (
    <div className="mm-page nf">
      <header className="mm-wrap nf-bar">
        {LANGS.map((l) => (
          <Link key={l} className="mm-wordmark" href={T[l].home} data-for={l}>
            Museo <i>Mundi</i>
          </Link>
        ))}
      </header>
      <main className="mm-wrap nf-main" id="contenido">
        {LANGS.map((l) => {
          const t = T[l];
          return (
            <div key={l} className="nf-lang" data-for={l} lang={l}>
              <div className="nf-copy">
                <p className="nf-code" aria-hidden="true">
                  404
                </p>
                <h1 className="mm-epoch-title nf-title">
                  {t.title[0]}
                  <em>{t.title[1]}</em>.
                </h1>
              </div>
              <div className="nf-side">
                <p className="mm-lead nf-lead">{t.lead}</p>
                <nav className="nf-links" aria-label="Museo Mundi">
                  <Link className="mm-btn mm-btn--primary" href={t.primary.href}>
                    {t.primary.label}
                  </Link>
                  <Link className="mm-btn mm-btn--secondary" href={t.home}>
                    Museo Mundi
                  </Link>
                </nav>
              </div>
            </div>
          );
        })}
        <figure className="nf-art">
          <div className="mm-media" style={{ aspectRatio: String(w.ratio), background: w.color }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
            <img
              src={img.src}
              srcSet={w.sizes.map((s) => `${s.src} ${s.width}w`).join(", ")}
              sizes="100vw"
              width={img.width}
              height={img.height}
              alt={`${w.title.es} / ${w.title.en}, ${w.date.en}`}
            />
          </div>
          <figcaption className="mm-credit mm-credit--below">
            {LANGS.map((l) => (
              <span key={l} data-for={l} lang={l}>
                {w.artist[l]}, <i>{w.title[l]}</i>, {w.date[l]} ·{" "}
                <a href={w.url} target="_blank" rel="noopener noreferrer">
                  {museumName(w, l)}
                </a>
              </span>
            ))}
          </figcaption>
        </figure>
      </main>
    </div>
  );
}
