"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { LabPainting } from "./CandleLab";

/**
 * La vidriera: el rosetón en lo alto de un interior oscuro y, en el suelo, la mancha de color que deja su luz.
 * El control mueve el sol del amanecer al atardecer: el vidrio se enciende y se apaga con la altura del sol,
 * y la proyección se desplaza y se alarga por el suelo. Todo con CSS a partir de --t; sin WebGL.
 * Al aparecer en pantalla, el sol recorre la mañana una vez; con movimiento reducido queda al mediodía.
 */
export function GlassLab({
  painting,
  label,
  hint,
  hourLabel,
  hours,
}: {
  painting: LabPainting;
  label: string;
  hint: string;
  hourLabel: string;
  hours: [string, string, string];
}) {
  const [t, setT] = useState(0.5);
  const stage = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = stage.current!;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now() + 300;
      const step = (now: number) => {
        if (touched.current) return;
        const k = Math.min(1, Math.max(0, (now - start) / 2600));
        setT(0.12 + (0.5 - 0.12) * (1 - Math.pow(1 - k, 3)));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const elev = Math.sin(Math.PI * t); // 0 al amanecer y al atardecer, 1 a mediodía
  const label3 = t < 0.33 ? hours[0] : t < 0.67 ? hours[1] : hours[2];

  return (
    <>
      <div
        ref={stage}
        className="gl2-stage"
        role="img"
        aria-label={`${label}. ${label3}.`}
        style={{ "--t": t.toFixed(3), "--e": elev.toFixed(3), "--src": `url(${painting.src})`, "--r": painting.ratio } as CSSProperties}
      >
        <div className="gl2-window">
          {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
          <img src={painting.src} srcSet={painting.srcSet} sizes="(min-width: 1024px) 24vw, 50vw" alt="" decoding="async" loading="lazy" />
        </div>
        <span className="gl2-beam" aria-hidden="true" />
        <div className="gl2-floor" aria-hidden="true">
          <span className="gl2-pool" />
        </div>
        <span className="gl2-sun" aria-hidden="true" />
      </div>
      <div className="mm-lab__foot">
        <p className="mm-lab__hint">{hint}</p>
        <div className="mm-lab__controls gl2-controls">
          <label className="mm-range">
            {hourLabel}: <strong>{label3}</strong>
            <input
              type="range"
              min={0.04}
              max={0.96}
              step={0.005}
              value={t}
              onChange={(e) => {
                touched.current = true;
                setT(Number(e.target.value));
              }}
            />
          </label>
        </div>
      </div>
      <p className="mm-credit cl-credit">{painting.credit}</p>
    </>
  );
}
