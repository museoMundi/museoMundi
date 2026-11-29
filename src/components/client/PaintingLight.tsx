"use client";

import { useEffect, useRef } from "react";
import { createRelight } from "@/lib/relight";

/**
 * Una pintura iluminada por tu vela (WebGL2): la luz sigue al puntero sobre el cuadro y, cuando lo dejas,
 * vuelve despacio a su punto de reposo (por ejemplo, la vela que el pintor puso dentro de la escena).
 * Se monta como capa de <Artwork overlay>. Sin WebGL2 o con movimiento reducido no dibuja nada y queda la obra.
 */
export function PaintingLight({ src, rest = [0.5, 0.4] }: { src: string; rest?: [number, number] }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const frame = canvas.parentElement!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const L = { x: rest[0], y: rest[1], tx: rest[0], ty: rest[1] };
    let lastMove = -Infinity;
    let raf = 0;
    let visible = false;
    let ready = false;
    const start = performance.now();

    const r = createRelight(canvas, {
      src,
      relief: 1.3, // lienzo: relieve leve
      ambient: 0.06,
      floor: 0.35,
      gain: 2.3,
      onReady: () => {
        ready = true;
        frame.classList.add("relit");
        if (visible) raf = requestAnimationFrame(loop);
      },
    });
    if (!r) return;

    function loop(now: number) {
      if (now - lastMove > 2200) {
        // Sin cursor, la luz vuelve a la vela del cuadro y respira un poco a su alrededor.
        const t = now / 1000;
        L.tx = rest[0] + Math.sin(t * 0.5) * 0.04;
        L.ty = rest[1] + Math.sin(t * 0.8) * 0.03;
      }
      L.x += (L.tx - L.x) * 0.08;
      L.y += (L.ty - L.y) * 0.08;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      r!.setLight(L.x * w, L.y * h, Math.max(w, h) * 0.75);
      const t = (now - start) / 1000;
      r!.draw(t, Math.min(1, t / 2.4));
      if (visible) raf = requestAnimationFrame(loop);
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rc = canvas.getBoundingClientRect();
      L.tx = Math.min(1, Math.max(0, (e.clientX - rc.left) / rc.width));
      L.ty = Math.min(1, Math.max(0, (e.clientY - rc.top) / rc.height));
      lastMove = performance.now();
    };
    // La luz responde al puntero en todo el bloque de la entrada, no solo encima del cuadro.
    const zone = canvas.closest<HTMLElement>("header, section") ?? frame;
    zone.addEventListener("pointermove", onMove);

    const ro = new ResizeObserver(() => r.resize());
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && ready) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      zone.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      frame.classList.remove("relit");
      r.destroy();
    };
  }, [src, rest]);

  return <canvas ref={ref} className="relit-canvas" aria-hidden="true" />;
}
