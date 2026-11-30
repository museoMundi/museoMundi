"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { LabPainting } from "./CandleLab";

export type SymbolSpot = { id: string; name: string; x: number; y: number; note: string };

/**
 * El mapa de símbolos: sobre La isla de los muertos de Arnold Böcklin, el visitante selecciona
 * los cuatro símbolos ocultos (pulsando en el cuadro o en los botones de abajo). Un velo oscuro
 * atenúa el resto de la pintura y concentra la luz suave en el símbolo elegido.
 */
export function SymbolLab({
  painting,
  label,
  hint,
  allLabel,
  allNote,
  symbols,
}: {
  painting: LabPainting;
  label: string;
  hint: string;
  allLabel: string;
  allNote: string;
  symbols: SymbolSpot[];
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const interactedRef = useRef(false);

  const active = symbols.find((s) => s.id === activeId) ?? null;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    // Demostración suave al entrar en pantalla: ilumina el primer símbolo ("La figura blanca").
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || interactedRef.current) return;
        io.disconnect();
        timer = window.setTimeout(() => {
          if (!interactedRef.current && symbols[0]) setActiveId(symbols[0].id);
        }, 450);
      },
      { threshold: 0.4 }
    );
    io.observe(stage);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, [symbols]);

  const pick = (id: string | null) => {
    interactedRef.current = true;
    setActiveId((cur) => (cur === id ? null : id));
  };

  return (
    <div aria-label={label}>
      <div
        ref={stageRef}
        className="sb-stage"
        style={
          {
            "--r": painting.ratio,
            "--media": painting.color,
            "--sx": active?.x ?? 0.5,
            "--sy": active?.y ?? 0.5,
          } as CSSProperties
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
        <img className="sb-stage__img" src={painting.src} srcSet={painting.srcSet} sizes="(min-width: 1024px) 48vw, 94vw" alt={painting.alt} />
        <div className={`sb-veil${active ? " is-active" : ""}`} aria-hidden="true" />
        {symbols.map((s) => (
          <button
            key={s.id}
            type="button"
            className="sb-pin"
            style={{ "--px": s.x, "--py": s.y } as CSSProperties}
            aria-label={s.name}
            aria-pressed={activeId === s.id}
            onClick={() => pick(s.id)}
          />
        ))}
      </div>

      <p className="sb-note" aria-live="polite">
        {active ? `${active.name}: ${active.note}` : allNote}
      </p>

      <div className="sb-buttons" role="group" aria-label={label}>
        <button type="button" className="sb-btn" aria-pressed={activeId === null} onClick={() => pick(null)}>
          {allLabel}
        </button>
        {symbols.map((s) => (
          <button key={s.id} type="button" className="sb-btn" aria-pressed={activeId === s.id} onClick={() => pick(s.id)}>
            {s.name}
          </button>
        ))}
      </div>

      <p className="mm-lab__hint">{hint}</p>
      <p className="mm-credit mm-credit--below">{painting.credit}</p>
    </div>
  );
}
