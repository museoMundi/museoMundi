"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Size = { src: string; width: number; height: number };

/**
 * La obra de cerca: entera dentro de su marco y, al hacer clic (o tocar), se acerca 3× en ese punto.
 * Acercada, la imagen sigue al puntero (o al dedo, arrastrando) para recorrerla como quien pega la nariz al cuadro.
 * Teclado: Enter o espacio acercan y alejan; las flechas la recorren; Escape vuelve a la obra entera.
 * La imagen grande se pide solo al acercarse por primera vez.
 */
export function WorkViewer({
  sizes,
  alt,
  color,
  ratio,
  labels,
}: {
  sizes: Size[];
  alt: string;
  color: string;
  ratio: number;
  labels: { zoomIn: string; zoomOut: string; hint: string; hintTouch: string; viewer: string };
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [big, setBig] = useState(false);
  const drag = useRef<{ x: number; y: number; px: number; py: number; moved: boolean } | null>(null);

  const mid = sizes.find((s) => s.width >= 1280) ?? sizes[sizes.length - 1];
  const largest = sizes[sizes.length - 1];

  const pointTo = useCallback((clientX: number, clientY: number) => {
    const r = stage.current!.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - r.top) / r.height) * 100));
    setPos({ x, y });
  }, []);

  const toggle = (clientX?: number, clientY?: number) => {
    if (!zoom && clientX !== undefined && clientY !== undefined) pointTo(clientX, clientY);
    setBig(true);
    setZoom((z) => !z);
  };

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setZoom(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  return (
    <figure className="wk-viewer">
      <div
        ref={stage}
        className={`wk-viewer__stage${zoom ? " is-zoom" : ""}`}
        style={{ aspectRatio: String(ratio), background: color, "--ratio": ratio } as CSSProperties}
        role="button"
        tabIndex={0}
        aria-pressed={zoom}
        aria-label={`${alt}. ${labels.viewer}`}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: false };
        }}
        onPointerMove={(e) => {
          if (!zoom) return;
          if (e.pointerType === "mouse") return pointTo(e.clientX, e.clientY);
          const d = drag.current;
          if (!d) return;
          const r = stage.current!.getBoundingClientRect();
          const dx = ((e.clientX - d.x) / r.width) * 100;
          const dy = ((e.clientY - d.y) / r.height) * 100;
          if (Math.abs(dx) + Math.abs(dy) > 1) d.moved = true;
          // Arrastrar mueve la obra con el dedo: el punto de vista va al revés.
          setPos({ x: Math.min(100, Math.max(0, d.px - dx)), y: Math.min(100, Math.max(0, d.py - dy)) });
        }}
        onPointerUp={(e) => {
          const d = drag.current;
          drag.current = null;
          if (d?.moved) return;
          toggle(e.clientX, e.clientY);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          } else if (zoom && e.key.startsWith("Arrow")) {
            e.preventDefault();
            const step = e.shiftKey ? 20 : 8;
            setPos((p) => ({
              x: Math.min(100, Math.max(0, p.x + (e.key === "ArrowRight" ? step : e.key === "ArrowLeft" ? -step : 0))),
              y: Math.min(100, Math.max(0, p.y + (e.key === "ArrowDown" ? step : e.key === "ArrowUp" ? -step : 0))),
            }));
          }
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
        <img
          src={big ? largest.src : mid.src}
          srcSet={big ? undefined : sizes.map((s) => `${s.src} ${s.width}w`).join(", ")}
          sizes="(min-width: 1024px) 62vw, 100vw"
          width={largest.width}
          height={largest.height}
          alt=""
          draggable={false}
          fetchPriority="high"
          style={{ transformOrigin: `${pos.x}% ${pos.y}%` }}
        />
      </div>
      <figcaption className="wk-viewer__bar">
        <span className="wk-viewer__hint wk-viewer__hint--mouse">{labels.hint}</span>
        <span className="wk-viewer__hint wk-viewer__hint--touch">{labels.hintTouch}</span>
        <button type="button" className="mm-btn mm-btn--text" onClick={() => toggle()}>
          {zoom ? labels.zoomOut : labels.zoomIn}
        </button>
      </figcaption>
    </figure>
  );
}
