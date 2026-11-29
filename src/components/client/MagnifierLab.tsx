"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { LabPainting } from "./CandleLab";

/**
 * La lupa: un círculo que aumenta la tela debajo del puntero, con la imagen grande (2800 px).
 * Mientras nadie la usa, recorre sola el cuadro para mostrar que está viva. Con el teclado, las flechas la mueven.
 * Sin JavaScript o con movimiento reducido, la lupa queda quieta en un detalle y sigue respondiendo al puntero.
 */
export function MagnifierLab({
  painting,
  large,
  label,
  hint,
  zoomLabel,
}: {
  painting: LabPainting;
  /** La versión más grande de la obra: la que se ve dentro de la lupa. */
  large: string;
  label: string;
  hint: string;
  zoomLabel: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(3);
  const pos = useRef({ x: 0.62, y: 0.42, tx: 0.62, ty: 0.42, last: -Infinity });

  useEffect(() => {
    const el = frame.current!;
    const ln = lens.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const P = pos.current;
    let raf = 0;
    let visible = false;

    const paint = () => {
      ln.style.setProperty("--mx", P.x.toFixed(4));
      ln.style.setProperty("--my", P.y.toFixed(4));
    };
    const loop = (now: number) => {
      if (!reduced && now - P.last > 2600) {
        // Paseo lento por el estanque mientras nadie mueve la lupa.
        const t = now / 1000;
        P.tx = 0.5 + Math.sin(t * 0.21) * 0.32;
        P.ty = 0.5 + Math.sin(t * 0.33 + 1) * 0.3;
      }
      const k = reduced ? 1 : 0.14;
      P.x += (P.tx - P.x) * k;
      P.y += (P.ty - P.y) * k;
      paint();
      if (visible) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      P.tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      P.ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      P.last = performance.now();
      if (reduced) paint();
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerdown", onMove);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    paint();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onMove);
    };
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const P = pos.current;
    const step = e.shiftKey ? 0.1 : 0.03;
    const d: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    const m = d[e.key];
    if (!m) return;
    e.preventDefault();
    P.tx = Math.min(1, Math.max(0, P.tx + m[0]));
    P.ty = Math.min(1, Math.max(0, P.ty + m[1]));
    P.last = performance.now();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      P.x = P.tx;
      P.y = P.ty;
      lens.current!.style.setProperty("--mx", P.x.toFixed(4));
      lens.current!.style.setProperty("--my", P.y.toFixed(4));
    }
  };

  return (
    <>
      <div
        ref={frame}
        className="mm-lab__stage mg-stage"
        style={{ aspectRatio: String(painting.ratio), "--media": painting.color, "--zoom": zoom, "--r": painting.ratio, "--large": `url(${large})` } as CSSProperties}
        tabIndex={0}
        role="img"
        aria-label={`${label}. ${painting.alt}`}
        onKeyDown={onKey}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
        <img className="mg-stage__img" src={painting.src} srcSet={painting.srcSet} sizes="(min-width: 1024px) 50vw, 90vw" alt="" decoding="async" loading="lazy" />
        <div ref={lens} className="mg-lens" aria-hidden="true" />
      </div>
      <div className="mm-lab__foot">
        <p className="mm-lab__hint">{hint}</p>
        <div className="mm-lab__controls">
          <label className="mm-range">
            {zoomLabel}
            <input type="range" min={2} max={6} step={0.5} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} />
            <output>×{zoom}</output>
          </label>
        </div>
      </div>
      <p className="mm-credit cl-credit">{painting.credit}</p>
    </>
  );
}
