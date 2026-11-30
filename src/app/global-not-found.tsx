import type { Metadata } from "next";
import Link from "next/link";
import { getWork } from "@/lib/works";
import { fontVariables } from "./fonts";
import "./globals.css";
import "@/styles/not-found.css";

// 404 para cualquier dirección que no existe. El layout raíz es /[lang], así que aquí no sabemos el idioma:
// la página habla en los dos, como una cartela bilingüe.

export const metadata: Metadata = {
  title: "Sala no encontrada · Room not found · Museo Mundi",
  robots: { index: false },
};

// La ciudad ideal: una plaza perfecta y sin nadie, como una sala que no existe.
const ROOM = "ciudad-ideal";

export default function GlobalNotFound() {
  const w = getWork(ROOM);
  const img = w.sizes[w.sizes.length - 1];
  return (
    <html lang="es" className={fontVariables}>
      <body suppressHydrationWarning>
        <div className="mm-page nf">
          <header className="mm-wrap nf-bar">
            <Link className="mm-wordmark" href="/">
              Museo <i>Mundi</i>
            </Link>
          </header>
          <main className="mm-wrap nf-main" id="contenido">
            <div className="nf-copy">
              <p className="nf-code" aria-hidden="true">
                404
              </p>
              <h1 className="mm-epoch-title nf-title">
                Esta sala está <em>vacía</em>.
              </h1>
              <p className="nf-en" lang="en">
                This room is empty.
              </p>
            </div>
            <div className="nf-side">
              <p className="mm-lead nf-lead">
                La dirección no lleva a ninguna sala del museo. Puede que el enlace esté mal copiado o que la sala haya cambiado de nombre.
                <span lang="en"> The address doesn’t lead to any room. The link may be mistyped, or the room may have a new name.</span>
              </p>
              <nav className="nf-links" aria-label="Museo Mundi">
                <Link className="mm-btn mm-btn--primary" href="/es/movimientos">
                  Ver todas las salas
                </Link>
                <Link className="mm-btn mm-btn--secondary" href="/en/movements" lang="en">
                  See every room
                </Link>
              </nav>
            </div>
            <figure className="nf-art">
              <div className="mm-media" style={{ aspectRatio: String(w.ratio), background: w.color }}>
                {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
                <img
                  src={img.src}
                  srcSet={w.sizes.map((s) => `${s.src} ${s.width}w`).join(", ")}
                  sizes="100vw"
                  width={img.width}
                  height={img.height}
                  alt={`${w.title.es}, ${w.date.es}`}
                />
              </div>
              <figcaption className="mm-credit mm-credit--below">
                {w.artist.es}, <i>{w.title.es}</i>, {w.date.es} ·{" "}
                <a href={w.url} target="_blank" rel="noopener noreferrer">
                  {w.museum}
                </a>
              </figcaption>
            </figure>
          </main>
        </div>
      </body>
    </html>
  );
}
