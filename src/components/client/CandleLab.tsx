"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createRelight } from "@/lib/relight";

export type LabPainting = { src: string; srcSet: string; ratio: number; color: string; alt: string; credit: string };

type Props = {
  label: string;
  hint: string;
  reachLabel: string;
  painting: LabPainting;
  initial?: { x: number; y: number; reach: number };
};

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Laboratorio de la vela (Barroco): una vela real sobre una pintura real.
 * El bodegón se reilumina en WebGL2 (relieve + luz baja y cálida); la llama sigue al puntero, al dedo o a las flechas,
 * y el control cambia su alcance. Sin WebGL2, la pintura se ve bajo un velo de oscuridad que también sigue a la llama.
 */
export function CandleLab({ label, hint, reachLabel, painting, initial = { x: 0.42, y: 0.34, reach: 0.55 } }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const light = useRef({ x: initial.x, y: initial.y, tx: initial.x, ty: initial.y, reach: initial.reach });
  const [reach, setReach] = useState(initial.reach);
  const [gl, setGl] = useState(false);

  useEffect(() => {
    const stage = stageRef.current!;
    const canvas = canvasRef.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = false;
    const start = performance.now();
    const L = light.current;

    // Velo CSS (sin WebGL2): las mismas coordenadas, en variables del escenario.
    const paintVeil = () => {
      stage.style.setProperty("--lx", `${(L.x * 100).toFixed(2)}%`);
      stage.style.setProperty("--ly", `${(L.y * 100).toFixed(2)}%`);
      stage.style.setProperty("--lr", `${(L.reach * 100).toFixed(1)}%`);
    };

    const r = createRelight(canvas, {
      src: painting.src,
      relief: 1.4, // lienzo: relieve leve
      ambient: 0.02, // tenebrismo: lo que la vela no toca, casi desaparece
      floor: 0.3,
      gain: 2.6,
      flame: true,
      onReady: () => {
        setGl(true);
        frame(performance.now());
      },
    });

    function frame(now: number) {
      // La llama llega con un poco de retraso, como una vela que se lleva en la mano.
      const k = reduced ? 1 : 0.16;
      L.x += (L.tx - L.x) * k;
      L.y += (L.ty - L.y) * k;
      paintVeil();
      if (r) {
        const rc = canvas.getBoundingClientRect();
        r.setLight(L.x * rc.width, L.y * rc.height, L.reach * Math.max(rc.width, rc.height));
        r.draw(reduced ? 0 : (now - start) / 1000);
      }
      const moving = Math.abs(L.tx - L.x) + Math.abs(L.ty - L.y) > 0.0005;
      if (visible && (!reduced || moving)) raf = requestAnimationFrame(frame);
    }
    const kick = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };

    const move = (e: PointerEvent) => {
      const rc = stage.getBoundingClientRect();
      L.tx = clamp((e.clientX - rc.left) / rc.width, 0.03, 0.97);
      L.ty = clamp((e.clientY - rc.top) / rc.height, 0.06, 0.92);
      if (reduced) kick();
    };
    const onKey = (e: KeyboardEvent) => {
      const step = e.shiftKey ? 0.1 : 0.03;
      if (e.key === "ArrowLeft") L.tx = Math.max(0.03, L.tx - step);
      else if (e.key === "ArrowRight") L.tx = Math.min(0.97, L.tx + step);
      else if (e.key === "ArrowUp") L.ty = Math.max(0.06, L.ty - step);
      else if (e.key === "ArrowDown") L.ty = Math.min(0.92, L.ty + step);
      else return;
      e.preventDefault();
      if (reduced) kick();
    };

    const ro = new ResizeObserver(() => {
      r?.resize();
      kick();
    });
    ro.observe(stage);
    // Solo dibuja mientras se ve.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) kick();
    });
    io.observe(stage);

    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerdown", move);
    stage.addEventListener("keydown", onKey);
    (stage as HTMLDivElement & { __kick?: () => void }).__kick = kick;
    paintVeil();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerdown", move);
      stage.removeEventListener("keydown", onKey);
      r?.destroy();
    };
  }, [painting.src]);

  return (
    <>
      <div
        ref={stageRef}
        className="mm-lab__stage cl-stage"
        data-gl={gl ? "" : undefined}
        tabIndex={0}
        role="application"
        aria-label={label}
        style={{ aspectRatio: String(painting.ratio), "--media": painting.color } as CSSProperties}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados por pnpm works */}
        <img className="cl-stage__img" src={painting.src} srcSet={painting.srcSet} sizes="(min-width: 1024px) 50vw, 90vw" alt={painting.alt} loading="lazy" decoding="async" />
        <span className="cl-stage__veil" aria-hidden="true" />
        <canvas ref={canvasRef} className="cl-stage__gl" aria-hidden="true" />
      </div>
      <div className="mm-lab__foot">
        <p className="mm-lab__hint">{hint}</p>
        <div className="mm-lab__controls">
          <label className="mm-range">
            {reachLabel}
            <input
              type="range"
              min={0.25}
              max={0.95}
              step={0.01}
              value={reach}
              onChange={(e) => {
                const v = Number(e.target.value);
                setReach(v);
                light.current.reach = v;
                (stageRef.current as (HTMLDivElement & { __kick?: () => void }) | null)?.__kick?.();
              }}
            />
          </label>
        </div>
      </div>
      <p className="mm-credit cl-credit">{painting.credit}</p>
    </>
  );
}
