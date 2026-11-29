"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  label: string;
  hint: string;
  reachLabel: string;
  initial?: { x: number; y: number; reach: number };
};

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function hexA(hex: string, a: number) {
  let h = hex.replace("#", "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  const n = parseInt(h.slice(0, 6), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/**
 * Laboratorio de la vela (Barroco): una sola fuente de luz decide qué se ve.
 * Puntero, toque o flechas del teclado mueven la vela; un control nativo cambia el alcance.
 */
export function CandleLab({ label, hint, reachLabel, initial = { x: 0.28, y: 0.4, reach: 0.6 } }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef({ x: initial.x, y: initial.y, reach: initial.reach, t: 0 });
  const [reach, setReach] = useState(initial.reach);

  useEffect(() => {
    const stage = stageRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;

    const draw = () => {
      const s = state.current;
      const W = canvas.width;
      const H = canvas.height;
      const lx = s.x * W;
      const ly = s.y * H;
      const flick = reduced ? 1 : 1 + Math.sin(s.t * 0.21) * 0.025 + Math.sin(s.t * 0.67) * 0.015;
      const R = s.reach * Math.max(W, H) * flick;
      const amber = getComputedStyle(stage).getPropertyValue("--highlight").trim() || "#e8a33d";
      const deep = "#0b0806";

      ctx.fillStyle = "#3a2a1f";
      ctx.fillRect(0, 0, W, H);
      const tableY = H * 0.68;
      ctx.fillStyle = "#4a3322";
      ctx.fillRect(0, tableY, W, H - tableY);
      ctx.fillStyle = "#2c1f16";
      ctx.fillRect(0, tableY, W, H * 0.012);

      const objs = [
        { k: "sphere", x: 0.62, r: 0.1, c: "#d9c09a" },
        { k: "jar", x: 0.8, r: 0.075, h: 0.3, c: "#9c2a33" },
        { k: "book", x: 0.42, r: 0.11, h: 0.06, c: "#7a5a3a" },
      ] as const;

      for (const o of objs) {
        const ox = o.x * W;
        const base = tableY + H * 0.03;
        const dx = ox - lx;
        const sl = clamp((base - ly) / (H * 0.25), 0.4, 3);
        // Sombra proyectada: se alarga y se aleja de la llama.
        ctx.save();
        ctx.fillStyle = "rgba(10,6,4,.7)";
        ctx.beginPath();
        ctx.ellipse(ox + (dx * 0.55) / sl, base + H * 0.012, o.r * W * (1 + (Math.abs(dx) / W) * 1.4), H * 0.022, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (o.k === "sphere") {
          const cy = base - o.r * W;
          const ang = Math.atan2(ly - cy, lx - ox);
          const g = ctx.createRadialGradient(ox + Math.cos(ang) * o.r * W * 0.5, cy + Math.sin(ang) * o.r * W * 0.5, o.r * W * 0.05, ox, cy, o.r * W * 1.05);
          g.addColorStop(0, "#fff3df");
          g.addColorStop(0.25, o.c);
          g.addColorStop(0.75, "#3b2616");
          g.addColorStop(1, deep);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(ox, cy, o.r * W, 0, Math.PI * 2);
          ctx.fill();
        } else if (o.k === "jar") {
          const w = o.r * W;
          const h = o.h * H;
          const left = ox - w;
          const top = base - h;
          const lit = lx < ox;
          const g = ctx.createLinearGradient(left, 0, left + 2 * w, 0);
          g.addColorStop(lit ? 0 : 1, "#e0646c");
          g.addColorStop(0.5, o.c);
          g.addColorStop(lit ? 1 : 0, deep);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(left, base);
          ctx.lineTo(left, top + w * 0.4);
          ctx.quadraticCurveTo(ox, top - w * 0.3, left + 2 * w, top + w * 0.4);
          ctx.lineTo(left + 2 * w, base);
          ctx.closePath();
          ctx.fill();
        } else {
          const bw = o.r * W * 2;
          const bh = o.h * H;
          const bl = ox - o.r * W;
          const bt = base - bh;
          const g = ctx.createLinearGradient(0, bt, 0, base);
          g.addColorStop(0, "#c9a57a");
          g.addColorStop(1, o.c);
          ctx.fillStyle = g;
          ctx.fillRect(bl, bt, bw, bh);
          ctx.fillStyle = "#e8d6b6";
          ctx.fillRect(bl + bw * 0.03, bt - bh * 0.18, bw * 0.94, bh * 0.22);
        }
      }

      // Oscuridad: la luz cae con la distancia a la llama.
      const dark = ctx.createRadialGradient(lx, ly, R * 0.02, lx, ly, R);
      dark.addColorStop(0, "rgba(0,0,0,0)");
      dark.addColorStop(0.35, "rgba(8,5,3,.25)");
      dark.addColorStop(0.75, "rgba(8,5,3,.86)");
      dark.addColorStop(1, "rgba(6,4,2,.97)");
      ctx.fillStyle = dark;
      ctx.fillRect(0, 0, W, H);

      // Calidez del ámbar sobre lo iluminado.
      ctx.save();
      ctx.globalCompositeOperation = "soft-light";
      const warm = ctx.createRadialGradient(lx, ly, 0, lx, ly, R * 0.6);
      warm.addColorStop(0, hexA(amber, 0.9));
      warm.addColorStop(1, hexA(amber, 0));
      ctx.fillStyle = warm;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();

      // La vela.
      const cw = W * 0.016;
      const ch = H * 0.11;
      ctx.fillStyle = "#e9dcc3";
      ctx.fillRect(lx - cw / 2, ly + H * 0.02, cw, ch);
      const fl = ctx.createRadialGradient(lx, ly, 0, lx, ly, H * 0.09 * flick);
      fl.addColorStop(0, "rgba(255,240,200,.95)");
      fl.addColorStop(0.3, hexA(amber, 0.55));
      fl.addColorStop(1, hexA(amber, 0));
      ctx.fillStyle = fl;
      ctx.beginPath();
      ctx.arc(lx, ly, H * 0.09 * flick, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff6e0";
      ctx.beginPath();
      ctx.moveTo(lx, ly - H * 0.045 * flick);
      ctx.quadraticCurveTo(lx + cw * 0.9, ly, lx, ly + H * 0.02);
      ctx.quadraticCurveTo(lx - cw * 0.9, ly, lx, ly - H * 0.045 * flick);
      ctx.fill();
    };

    const size = () => {
      const r = stage.getBoundingClientRect();
      const d = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(r.width * d));
      canvas.height = Math.max(1, Math.round(r.height * d));
      draw();
    };

    const loop = () => {
      state.current.t++;
      draw();
      raf = requestAnimationFrame(loop);
    };

    const move = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      state.current.x = clamp((e.clientX - r.left) / r.width, 0.05, 0.95);
      state.current.y = clamp((e.clientY - r.top) / r.height, 0.12, 0.62);
      if (reduced) draw();
    };

    const onKey = (e: KeyboardEvent) => {
      const step = e.shiftKey ? 0.1 : 0.03;
      const s = state.current;
      if (e.key === "ArrowLeft") s.x = Math.max(0.05, s.x - step);
      else if (e.key === "ArrowRight") s.x = Math.min(0.95, s.x + step);
      else if (e.key === "ArrowUp") s.y = Math.max(0.12, s.y - step);
      else if (e.key === "ArrowDown") s.y = Math.min(0.62, s.y + step);
      else return;
      e.preventDefault();
      draw();
    };

    // Solo anima mientras está en pantalla.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) loop();
    });

    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerdown", move);
    stage.addEventListener("keydown", onKey);
    const ro = new ResizeObserver(size);
    ro.observe(stage);
    io.observe(stage);
    size();
    (stage as HTMLDivElement & { __draw?: () => void }).__draw = draw;

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerdown", move);
      stage.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <div ref={stageRef} className="mm-lab__stage" tabIndex={0} role="application" aria-label={label}>
        <canvas ref={canvasRef} />
      </div>
      <div className="mm-lab__foot">
        <p className="mm-lab__hint">{hint}</p>
        <div className="mm-lab__controls">
          <label className="mm-range">
            {reachLabel}
            <input
              type="range"
              min={0.3}
              max={0.95}
              step={0.01}
              value={reach}
              onChange={(e) => {
                const v = Number(e.target.value);
                setReach(v);
                state.current.reach = v;
                (stageRef.current as (HTMLDivElement & { __draw?: () => void }) | null)?.__draw?.();
              }}
            />
          </label>
        </div>
      </div>
    </>
  );
}
