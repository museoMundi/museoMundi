"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import type { LabPainting } from "./CandleLab";

export type FrameView = { id: string; name: string; x: number; y: number; zoom: number; note: string };

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/**
 * El visor realista: sobre La feria de caballos de Rosa Bonheur (un lienzo de 5 metros), el visitante
 * cambia el encuadre pulsando vistas, arrastrando con ratón/táctil o moviéndose con las flechas del teclado.
 * Sin dependencias ni WebGL: usa la imagen de alta resolución con transform-origin y scale.
 */
export function FrameLab({
  painting,
  label,
  hint,
  views,
}: {
  painting: LabPainting;
  label: string;
  hint: string;
  views: FrameView[];
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>(views[0].id);
  const [pos, setPos] = useState({ x: views[0].x, y: views[0].y, zoom: views[0].zoom });
  const [dragging, setDragging] = useState(false);
  const dragOrigin = useRef<{ px: number; py: number; x: number; y: number } | null>(null);
  const interactedRef = useRef(false);

  const activeView = views.find((v) => v.id === activeId);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    // Demostración suave al entrar en pantalla: se acerca un instante al segundo encuadre ("El esfuerzo").
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || interactedRef.current) return;
        io.disconnect();
        const demo = views[1];
        if (!demo) return;
        timer = window.setTimeout(() => {
          if (interactedRef.current) return;
          setActiveId(demo.id);
          setPos({ x: demo.x, y: demo.y, zoom: demo.zoom });
        }, 450);
      },
      { threshold: 0.4 }
    );
    io.observe(stage);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, [views]);

  const selectView = (v: FrameView) => {
    interactedRef.current = true;
    setActiveId(v.id);
    setPos({ x: v.x, y: v.y, zoom: v.zoom });
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    interactedRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    const nextZoom = pos.zoom <= 1.05 ? 2.2 : pos.zoom;
    if (nextZoom !== pos.zoom) {
      const r = e.currentTarget.getBoundingClientRect();
      const nx = clamp((e.clientX - r.left) / r.width, 0.08, 0.92);
      const ny = clamp((e.clientY - r.top) / r.height, 0.1, 0.9);
      setActiveId("");
      setPos({ x: nx, y: ny, zoom: nextZoom });
      dragOrigin.current = { px: e.clientX, py: e.clientY, x: nx, y: ny };
    } else {
      dragOrigin.current = { px: e.clientX, py: e.clientY, x: pos.x, y: pos.y };
    }
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragOrigin.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - dragOrigin.current.px) / r.width;
    const dy = (e.clientY - dragOrigin.current.py) / r.height;
    setActiveId("");
    setPos((p) => ({
      ...p,
      x: clamp(dragOrigin.current!.x - dx * 0.85, 0.05, 0.95),
      y: clamp(dragOrigin.current!.y - dy * 0.85, 0.08, 0.92),
    }));
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setDragging(false);
      dragOrigin.current = null;
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = 0.07;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      interactedRef.current = true;
      setActiveId("");
      setPos((p) => ({
        zoom: p.zoom <= 1.05 ? 2.2 : p.zoom,
        x: clamp(p.x + (e.key === "ArrowRight" ? step : e.key === "ArrowLeft" ? -step : 0), 0.05, 0.95),
        y: clamp(p.y + (e.key === "ArrowDown" ? step : e.key === "ArrowUp" ? -step : 0), 0.08, 0.92),
      }));
    }
  };

  return (
    <div aria-label={label}>
      <div
        ref={stageRef}
        className={`fl-stage${dragging ? " is-dragging" : ""}`}
        tabIndex={0}
        role="application"
        aria-label={label}
        style={{ "--r": painting.ratio, "--media": painting.color, "--fx": pos.x, "--fy": pos.y, "--fz": pos.zoom } as CSSProperties}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
        <img className="fl-stage__img" src={painting.src} srcSet={painting.srcSet} sizes="(min-width: 1024px) 54vw, 96vw" alt={painting.alt} draggable={false} />
        <div className={`fl-reticle${pos.zoom > 1.05 ? " is-zoomed" : ""}`} aria-hidden="true" />
      </div>

      <p className="fl-note" aria-live="polite">
        {activeView ? activeView.note : views[0].note}
      </p>

      <div className="fl-views" role="group" aria-label={label}>
        {views.map((v) => (
          <button
            key={v.id}
            type="button"
            className="fl-btn"
            aria-pressed={activeId === v.id}
            onClick={() => selectView(v)}
          >
            {v.name}
          </button>
        ))}
      </div>

      <p className="mm-lab__hint">{hint}</p>
      <p className="mm-credit mm-credit--below">{painting.credit}</p>
    </div>
  );
}
