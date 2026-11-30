"use client";

import { useEffect, useState } from "react";

/**
 * Lee el progreso guardado por VisitMark (localStorage "mm:progress") y lo pinta en la página del recorrido:
 * cada parada con [data-visit="id"] recibe data-visited, y su [data-visit-date="id"] muestra la fecha.
 * Devuelve la frase de progreso. Sin progreso o sin almacenamiento, todo se ve como una primera visita.
 */
export function JourneyProgress({ ids, lang, labels }: { ids: string[]; lang: string; labels: string[] }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let tickets: Record<string, string> = {};
    try {
      const p = JSON.parse(localStorage.getItem("mm:progress") ?? "null");
      if (p && p.v === 1 && p.tickets) tickets = p.tickets;
    } catch {}
    const fmt = new Intl.DateTimeFormat(lang === "es" ? "es" : "en", { day: "numeric", month: "long", year: "numeric" });
    let n = 0;
    for (const id of ids) {
      const iso = tickets[id];
      if (!iso) continue;
      n++;
      document.querySelectorAll<HTMLElement>(`[data-visit="${id}"]`).forEach((el) => (el.dataset.visited = ""));
      const [y, m, d] = iso.split("-").map(Number);
      document.querySelectorAll<HTMLElement>(`[data-visit-date="${id}"]`).forEach((el) => (el.textContent = fmt.format(new Date(y, m - 1, d))));
    }
    // Se lee una vez del almacenamiento del navegador al montar: es un dato externo, no estado de React.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCount(n);
  }, [ids, lang]);

  return (
    <p className="jr-progress__text" aria-live="polite">
      {labels[count]}
    </p>
  );
}
