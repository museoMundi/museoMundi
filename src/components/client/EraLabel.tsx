"use client";

import { useEffect, useState } from "react";

type Era = { name: string; dates: string; theme: string | null };

/**
 * Cartela fija de la portada: dice en qué época está el visitante, como el rótulo de una sala de museo.
 * Lee las secciones con data-era (y su data-theme) y adopta la piel de la que cruza la mitad de la pantalla.
 * En la cueva no aparece: la entrada ya tiene sus rótulos.
 */
export function EraLabel() {
  const [era, setEra] = useState<Era | null>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.55;
      let found: Era | null = null;
      for (const el of document.querySelectorAll<HTMLElement>("[data-era]")) {
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) {
          found = { name: el.dataset.era ?? "", dates: el.dataset.eraDates ?? "", theme: el.dataset.theme ?? null };
          break;
        }
      }
      setEra((prev) => (prev?.name === found?.name ? prev : found));
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <p className={`lp-era${era ? " is-on" : ""}`} data-theme={era?.theme ?? undefined} aria-hidden="true">
      {era && (
        <>
          <span className="lp-era__name">{era.name}</span>
          <span className="lp-era__dates">{era.dates}</span>
        </>
      )}
    </p>
  );
}
