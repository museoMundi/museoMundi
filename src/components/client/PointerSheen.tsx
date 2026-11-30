"use client";

import { useEffect, useRef } from "react";

/**
 * Brillo sobre el mármol: una luz suave que sigue al puntero por la obra y, cuando lo dejas, vuelve despacio a su
 * sitio. Solo escribe --sx/--sy en la capa; el CSS dibuja la luz. Con movimiento reducido o en táctil queda quieta.
 */
export function PointerSheen({ rest = [0.35, 0.25] }: { rest?: [number, number] }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const zone = el.closest<HTMLElement>("header, section") ?? el.parentElement!;
    const P = { x: rest[0], y: rest[1], tx: rest[0], ty: rest[1], last: -Infinity };
    const paint = () => {
      el.style.setProperty("--sx", `${(P.x * 100).toFixed(2)}%`);
      el.style.setProperty("--sy", `${(P.y * 100).toFixed(2)}%`);
    };
    paint();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const loop = (now: number) => {
      if (now - P.last > 2400) {
        P.tx = rest[0];
        P.ty = rest[1];
      }
      P.x += (P.tx - P.x) * 0.08;
      P.y += (P.ty - P.y) * 0.08;
      paint();
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      P.tx = Math.min(1.1, Math.max(-0.1, (e.clientX - r.left) / r.width));
      P.ty = Math.min(1.1, Math.max(-0.1, (e.clientY - r.top) / r.height));
      P.last = performance.now();
    };
    zone.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      zone.removeEventListener("pointermove", onMove);
    };
  }, [rest]);

  return <span ref={ref} className="sheen" aria-hidden="true" />;
}
