"use client";

import { useEffect, useRef, useState } from "react";

const KEY = "mm:progress";
type Progress = { v: 1; visited: string[]; tickets: Record<string, string> };

function read(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    const p = raw ? (JSON.parse(raw) as Progress) : null;
    if (p && p.v === 1 && Array.isArray(p.visited)) return p;
  } catch {}
  return { v: 1, visited: [], tickets: {} };
}

/**
 * Marca la sala como visitada cuando el ticket entra en pantalla (sin cuentas: solo localStorage)
 * y escribe la fecha de la visita. Si el navegador no deja guardar, el ticket se ve igual.
 */
export function VisitMark({ movement, lang, savedLabel }: { movement: string; lang: string; savedLabel: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [date, setDate] = useState<string | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const p = read();
      const iso = p.tickets[movement] ?? new Date().toISOString().slice(0, 10);
      if (!p.visited.includes(movement)) p.visited.push(movement);
      p.tickets[movement] = iso;
      try {
        localStorage.setItem(KEY, JSON.stringify(p));
      } catch {}
      const [y, m, d] = iso.split("-").map(Number);
      setDate(new Intl.DateTimeFormat(lang === "es" ? "es" : "en", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(y, m - 1, d)));
    });
    io.observe(el);
    return () => io.disconnect();
  }, [movement, lang]);

  return (
    <span ref={ref} aria-live="polite" title={date ? savedLabel : undefined}>
      {date ?? "—"}
    </span>
  );
}
