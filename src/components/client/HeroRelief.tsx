"use client";

import { useEffect, useRef } from "react";
import { createRelight } from "@/lib/relight";

/**
 * Luz rasante sobre la Cueva de las Manos (WebGL2).
 * La llama de HeroTorch (--tx, --ty, --tr en el escenario [data-torch]) se convierte en una luz baja que ilumina el relieve de la roca.
 * Si no hay WebGL2 no hace nada y queda la antorcha en CSS. Al estar listo añade .has-gl al escenario.
 */
export function HeroRelief({ src, focus }: { src: string; focus: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.closest<HTMLElement>("[data-torch]");
    if (!canvas || !hero) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let ready = false;
    const start = performance.now();

    const r = createRelight(canvas, {
      src,
      focus,
      relief: 3.2,
      ambient: 0.05,
      floor: 0.4,
      gain: 2.1,
      onReady: () => {
        ready = true;
        hero.classList.add("has-gl");
        if (reduced) draw(performance.now());
        else raf = requestAnimationFrame(loop);
      },
    });
    if (!r) return; // sin WebGL2: queda la antorcha en CSS

    function draw(now: number) {
      const rc = canvas!.getBoundingClientRect();
      const rh = hero!.getBoundingClientRect();
      const tx = parseFloat(hero!.style.getPropertyValue("--tx")) || rh.width * 0.64;
      const ty = parseFloat(hero!.style.getPropertyValue("--ty")) || rh.height * 0.42;
      const tr = parseFloat(hero!.style.getPropertyValue("--tr")) || Math.max(rh.width, rh.height) * 0.36;
      r!.setLight(tx + rh.left - rc.left, ty + rh.top - rc.top, tr * 1.35);
      const t = (now - start) / 1000;
      // Entrada de 2,8 s que se posa al final (los ojos se acostumbran a la oscuridad).
      const k = Math.min(1, t / 2.8);
      r!.draw(reduced ? 0 : t, reduced ? 1 : 1 - Math.pow(1 - k, 3));
    }
    function loop(now: number) {
      draw(now);
      if (!reduced && visible) raf = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => {
      r.resize();
      if (ready && reduced) draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && ready && !reduced) raf = requestAnimationFrame(loop);
    });
    io.observe(hero.parentElement ?? hero);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      hero.classList.remove("has-gl");
      r.destroy();
    };
  }, [src, focus]);

  return <canvas ref={ref} className="lp-cave__gl" aria-hidden="true" />;
}
