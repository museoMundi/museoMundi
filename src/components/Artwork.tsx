import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getWork, museumName } from "@/lib/works";

type Props = {
  slug: string;
  lang: Locale;
  /** Atributo sizes del <img>: cuánto ocupa la imagen en la grilla. */
  sizes: string;
  /** Proporción del marco. Por defecto, la de la obra. */
  ratio?: string;
  /** Acercamiento para mostrar un detalle (1 = obra completa). */
  zoom?: number;
  caption?: "cartela" | "credit" | "none";
  priority?: boolean;
  /** Encuadre propio (object-position) cuando la obra se recorta distinto que en su ficha. */
  focus?: string;
  className?: string;
  mediaClassName?: string;
  /** Cargar ya aunque esté fuera de pantalla, sin prioridad alta (paredes de un carrusel anclado). */
  eager?: boolean;
  /** Variables CSS del <figure> (p. ej. --i para escalonar). */
  style?: CSSProperties;
  /** Capa sobre la imagen, dentro del mismo marco (un canvas de WebGL que reinterpreta la obra). */
  overlay?: ReactNode;
};

/** Una obra real de dominio público: imagen con su color de espera y su cartela. */
export function Artwork({ slug, lang, sizes, ratio, zoom = 1, caption = "cartela", priority, focus, className, mediaClassName, overlay, style, eager }: Props) {
  const w = getWork(slug);
  const t = getDictionary(lang).artwork;
  const largest = w.sizes[w.sizes.length - 1];
  const alt = `${w.title[lang]}${w.artist[lang] ? `, ${w.artist[lang]}` : ""}, ${w.date[lang]}`;

  const mediaStyle = { "--ratio": ratio ?? String(w.ratio), "--media": w.color } as CSSProperties;
  const imgStyle: CSSProperties = {
    objectPosition: focus ?? w.focus,
    ...(zoom !== 1 ? { transform: `scale(${zoom})`, transformOrigin: focus ?? w.focus } : {}),
  };

  return (
    <figure className={["mm-artwork-fig", className].filter(Boolean).join(" ")} style={style}>
      <div className={["mm-media", mediaClassName].filter(Boolean).join(" ")} style={mediaStyle}>
        {/* eslint-disable-next-line @next/next/no-img-element -- los tamaños se generan en pnpm works, sin optimizador */}
        <img
          src={largest.src}
          srcSet={w.sizes.map((s) => `${s.src} ${s.width}w`).join(", ")}
          sizes={sizes}
          width={largest.width}
          height={largest.height}
          alt={alt}
          loading={priority || eager ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          style={imgStyle}
        />
        {overlay}
      </div>
      {caption === "cartela" && (
        <figcaption className="mm-cartela mm-cartela--compact mm-cartela--fig">
          <p className="mm-cartela__artist">
            {w.artist[lang] ?? "—"} <span>· {w.date[lang]}</span>
          </p>
          <p className="mm-cartela__title">
            <Link href={`${href(lang, "works")}/${slug}`}>{w.title[lang]}</Link>
          </p>
          <p className="mm-meta mm-cartela__source">
            <a href={w.url} target="_blank" rel="noopener noreferrer">
              {museumName(w, lang)}
            </a>{" "}
            · {t.publicDomain}
          </p>
        </figcaption>
      )}
      {caption === "credit" && (
        <figcaption className="mm-credit mm-credit--below">
          {w.artist[lang] ?? "—"},{" "}
          <Link href={`${href(lang, "works")}/${slug}`}>
            <i>{w.title[lang]}</i>
          </Link>
          , {w.date[lang]} ·{" "}
          <a href={w.url} target="_blank" rel="noopener noreferrer">
            {museumName(w, lang)}
          </a>
        </figcaption>
      )}
    </figure>
  );
}
