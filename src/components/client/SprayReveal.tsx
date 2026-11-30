"use client";

import { useEffect, useRef } from "react";

/**
 * Revela la obra como pigmento soplado: la imagen empieza cubierta por la roca oscura y una nube de gotas la va
 * descubriendo desde un punto, con el borde irregular de un estarcido. Se monta como capa de <Artwork overlay>.
 * Con movimiento reducido no se dibuja nada y la obra se ve desde el principio.
 */
export function SprayReveal({ origin = [0.45, 0.5], color = "#15100c", duration = 2400 }: { origin?: [number, number]; color?: string; duration?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ox0, oy0] = origin;

  useEffect(() => {
    const canvas = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      canvas.style.display = "none";
      return;
    }
    const ctx = canvas.getContext("2d")!;
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "destination-out";

    const ox = ox0 * w;
    const oy = oy0 * h;
    const far = Math.hypot(Math.max(ox, w - ox), Math.max(oy, h - oy));
    const start = performance.now() + 250;
    let raf = 0;

    const frame = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      const e = 1 - Math.pow(1 - t, 3);
      const reach = far * 1.1 * e;
      // Gotas: más densas cerca del frente que avanza, para un borde de estarcido.
      const n = 900;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const d = reach * Math.sqrt(Math.random());
        const x = ox + Math.cos(a) * d;
        const y = oy + Math.sin(a) * d;
        const rad = (1 + Math.random() * 5) * dpr * (0.6 + e);
        ctx.globalAlpha = 0.25 + Math.random() * 0.5;
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      // El centro ya soplado queda limpio.
      ctx.globalAlpha = 1;
      const core = ctx.createRadialGradient(ox, oy, 0, ox, oy, Math.max(1, reach * 0.8));
      core.addColorStop(0, "#000");
      core.addColorStop(0.85, "#000");
      core.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(ox, oy, Math.max(1, reach * 0.8), 0, Math.PI * 2);
      ctx.fill();
      if (t < 1) raf = requestAnimationFrame(frame);
      else canvas.style.opacity = "0";
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [ox0, oy0, color, duration]);

  return <canvas ref={ref} className="spray-canvas" aria-hidden="true" />;
}
