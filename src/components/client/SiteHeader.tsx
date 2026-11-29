"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { href, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";

type Props = {
  lang: Locale;
  t: Dictionary["nav"];
  overImage?: boolean;
  /** Dirección de esta misma página en cada idioma, cuando el slug cambia (/es/movimientos/barroco ↔ /en/movements/baroque). */
  alternates?: Partial<Record<Locale, string>>;
};

export function SiteHeader({ lang, t, overImage = false, alternates }: Props) {
  const pathname = usePathname();
  const [solid, setSolid] = useState(!overImage);
  const [open, setOpen] = useState(false);

  // Sobre la imagen del hero la cabecera es transparente; al bajar, se vuelve papel.
  useEffect(() => {
    if (!overImage) return;
    const update = () => setSolid(window.scrollY > window.innerHeight * 0.82);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [overImage]);

  useEffect(() => {
    document.documentElement.classList.toggle("mm-menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { key: "movements", label: t.movements },
    { key: "artists", label: t.artists },
    { key: "journey", label: t.journey },
    { key: "about", label: t.about },
  ] as const;

  const swap = (to: Locale) => alternates?.[to] ?? pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${to}`);

  return (
    <header className="mm-header" data-solid={solid || open ? "" : undefined} data-open={open ? "" : undefined}>
      <a className="mm-skip" href="#contenido">
        {t.skip}
      </a>
      <nav className="mm-wrap mm-header__bar" aria-label={t.label}>
        <Link className="mm-wordmark" href={href(lang)} onClick={() => setOpen(false)}>
          Museo <i>Mundi</i>
        </Link>
        <ul className="mm-nav__links">
          {links.map((l) => (
            <li key={l.key}>
              <Link href={href(lang, l.key)}>{l.label}</Link>
            </li>
          ))}
        </ul>
        <div className="mm-lang" role="group" aria-label={t.language}>
          {locales.map((l) => (
            <Link key={l} href={swap(l)} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}>
              {l.toUpperCase()}
            </Link>
          ))}
        </div>
        <button
          type="button"
          className="mm-btn mm-btn--text mm-header__menu"
          aria-expanded={open}
          aria-controls="mm-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? t.close : t.menu}
        </button>
      </nav>
      <div id="mm-menu" className="mm-menu" hidden={!open}>
        <ol className="mm-wrap mm-menu__list">
          {links.map((l, i) => (
            <li key={l.key}>
              <span className="mm-numeral">0{i + 1}</span>
              <Link href={href(lang, l.key)} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </header>
  );
}
