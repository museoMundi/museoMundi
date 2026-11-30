"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { LabPainting } from "./CandleLab";

export type StoryPanel = { id: string; name: string; x: number; y: number; note: string };

const ROMAN = ["I", "II", "III", "IV"];

/**
 * El muro narrativo: recorre en secuencia (de izquierda a derecha) las cuatro viñetas de la escena
 * del cometa Halley en el Tapiz de Bayeux (c. 1070), con navegación por clics o flechas del teclado.
 */
export function StoryWallLab({
  painting,
  label,
  hint,
  allLabel,
  allNote,
  panels,
}: {
  painting: LabPainting;
  label: string;
  hint: string;
  allLabel: string;
  allNote: string;
  panels: StoryPanel[];
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const interactedRef = useRef(false);

  const active = activeIndex !== null ? panels[activeIndex] : null;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    // Demostración suave al entrar en pantalla: ilumina la primera viñeta ("I · El cometa").
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || interactedRef.current) return;
        io.disconnect();
        timer = window.setTimeout(() => {
          if (!interactedRef.current) setActiveIndex(0);
        }, 450);
      },
      { threshold: 0.4 }
    );
    io.observe(stage);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  const select = (idx: number | null) => {
    interactedRef.current = true;
    setActiveIndex((cur) => (cur === idx ? null : idx));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      interactedRef.current = true;
      setActiveIndex((cur) => (cur === null ? 0 : (cur + 1) % panels.length));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      interactedRef.current = true;
      setActiveIndex((cur) => (cur === null ? panels.length - 1 : (cur - 1 + panels.length) % panels.length));
    }
  };

  return (
    <div aria-label={label} onKeyDown={onKeyDown}>
      <div
        ref={stageRef}
        className="sw-stage"
        style={
          {
            "--r": painting.ratio,
            "--media": painting.color,
            "--px": active?.x ?? 0.5,
            "--py": active?.y ?? 0.5,
          } as CSSProperties
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
        <img className="sw-stage__img" src={painting.src} srcSet={painting.srcSet} sizes="(min-width: 1024px) 50vw, 96vw" alt={painting.alt} />
        <div className={`sw-veil${active ? " is-active" : ""}`} aria-hidden="true" />
        {panels.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className="sw-pin"
            style={{ "--px": p.x, "--py": p.y } as CSSProperties}
            aria-label={p.name}
            aria-pressed={activeIndex === i}
            onClick={() => select(i)}
          >
            {ROMAN[i]}
          </button>
        ))}
      </div>

      <p className="sw-note" aria-live="polite">
        {active ? `${active.name}: ${active.note}` : allNote}
      </p>

      <div className="sw-buttons" role="group" aria-label={label}>
        <button type="button" className="sw-btn" aria-pressed={activeIndex === null} onClick={() => select(null)}>
          {allLabel}
        </button>
        {panels.map((p, i) => (
          <button key={p.id} type="button" className="sw-btn" aria-pressed={activeIndex === i} onClick={() => select(i)}>
            {p.name}
          </button>
        ))}
      </div>

      <p className="mm-lab__hint">{hint}</p>
      <p className="mm-credit mm-credit--below">{painting.credit}</p>
    </div>
  );
}
