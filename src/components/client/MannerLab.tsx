"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { LabPainting } from "./CandleLab";

/**
 * El canon elástico: sobre La Asunción de la Virgen de El Greco, el visitante ajusta la proporción
 * vertical (de las 8 cabezas clásicas del Renacimiento a las 10,5 cabezas manieristas) y la acidez
 * del color (tonos cálidos ↔ paleta eléctrica y fría), viendo en directo la regla lateral de cabezas.
 */
export function MannerLab({
  painting,
  label,
  hint,
  stretchLabel,
  classicEnd,
  mannerEnd,
  colourLabel,
  warmEnd,
  acidEnd,
}: {
  painting: LabPainting;
  label: string;
  hint: string;
  stretchLabel: string;
  classicEnd: string;
  mannerEnd: string;
  colourLabel: string;
  warmEnd: string;
  acidEnd: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stretch, setStretch] = useState(72); // 0 = 8 cab., 100 = 10.5 cab.
  const [acid, setAcid] = useState(65);       // 0 = cálido, 100 = eléctrico
  const interactedRef = useRef(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || interactedRef.current) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1600;
        const step = (now: number) => {
          if (interactedRef.current) return;
          const k = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - k, 3);
          setStretch(Math.round(12 + eased * 60));
          setAcid(Math.round(15 + eased * 50));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.35 }
    );
    io.observe(stage);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const heads = (8 + (stretch / 100) * 2.5).toFixed(1);
  // Al pasar de 0 → 100, la figura se estiliza verticalmente (sx baja levemente, sy sube).
  const sx = 1.08 - (stretch / 100) * 0.14;
  const sy = 0.92 + (stretch / 100) * 0.22;
  const hue = (acid / 100) * -14;
  const sat = 88 + (acid / 100) * 42;
  const con = 94 + (acid / 100) * 20;
  const marks = Math.round(Number(heads));

  return (
    <div ref={stageRef} aria-label={label}>
      <div
        className="ml-stage"
        style={
          {
            "--media": painting.color,
            "--sx": sx.toFixed(3),
            "--sy": sy.toFixed(3),
            "--hue": `${hue.toFixed(1)}deg`,
            "--sat": `${sat.toFixed(0)}%`,
            "--con": `${con.toFixed(0)}%`,
          } as CSSProperties
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
        <img className="ml-stage__img" src={painting.src} srcSet={painting.srcSet} sizes="(min-width: 1024px) 38vw, 90vw" alt={painting.alt} />
        <div className="ml-ruler" aria-hidden="true">
          {Array.from({ length: marks }, (_, i) => (
            <span key={i}>{i + 1}</span>
          ))}
        </div>
      </div>

      <div className="ml-controls">
        <label className="ml-slider">
          <span className="ml-slider__ends">
            <span>{classicEnd}</span>
            <output aria-live="polite">
              {stretchLabel} · {heads}
            </output>
            <span>{mannerEnd}</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={stretch}
            aria-label={stretchLabel}
            onChange={(e) => {
              interactedRef.current = true;
              setStretch(Number(e.target.value));
            }}
          />
        </label>

        <label className="ml-slider">
          <span className="ml-slider__ends">
            <span>{warmEnd}</span>
            <output aria-live="polite">
              {colourLabel} · {acid}%
            </output>
            <span>{acidEnd}</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={acid}
            aria-label={colourLabel}
            onChange={(e) => {
              interactedRef.current = true;
              setAcid(Number(e.target.value));
            }}
          />
        </label>
      </div>

      <p className="mm-lab__hint">{hint}</p>
      <p className="mm-credit mm-credit--below">{painting.credit}</p>
    </div>
  );
}
