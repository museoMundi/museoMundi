"use client";

import { useEffect, useRef, useState } from "react";

type Props = { label: string; eras: { id: string; name: string }[] };

/**
 * Barra fija de épocas. Marca la época que estás recorriendo (la que cruza el tercio superior de la pantalla)
 * y mantiene su enlace a la vista cuando la barra se desplaza en horizontal en móvil.
 */
export function EraNav({ label, eras }: Props) {
  const [current, setCurrent] = useState(eras[0]?.id);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const sections = eras.map((e) => document.getElementById(`era-${e.id}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id.replace("era-", ""));
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [eras]);

  useEffect(() => {
    const link = listRef.current?.querySelector<HTMLElement>(`[data-era="${current}"]`);
    link?.scrollIntoView({ inline: "nearest", block: "nearest" });
  }, [current]);

  return (
    <nav className="mv-eras" aria-label={label}>
      <ol ref={listRef} className="mm-wrap">
        {eras.map((e) => (
          <li key={e.id}>
            <a href={`#era-${e.id}`} data-era={e.id} aria-current={current === e.id ? "true" : undefined}>
              {e.name}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
