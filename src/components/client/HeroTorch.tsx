"use client";

import { useEffect, useRef } from "react";

/**
 * Antorcha del hero: la cueva está a oscuras y la luz sigue al puntero, como quien entra con una llama.
 * Sin puntero (táctil) o mientras nadie lo mueve, la luz deriva despacio sola.
 * Mueve --tx, --ty y --tr en el <header> padre; el dibujo lo hace el CSS (.lp-hero__dark / __glow).
 */
export function HeroTorch() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = ref.current?.parentElement;
    if (!hero) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pos = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let lastMove = -Infinity;
    let raf = 0;
    let visible = true;
    let t = 0;

    const place = () => {
      const r = hero.getBoundingClientRect();
      // Arranca sobre las manos de la pared, a la derecha del titular.
      pos.x = target.x = r.width * 0.64;
      pos.y = target.y = r.height * 0.42;
    };
    place();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = hero.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      lastMove = performance.now();
      hero.classList.add("is-lit");
    };

    const loop = (now: number) => {
      t += 1;
      const r = hero.getBoundingClientRect();
      if (now - lastMove > 2500) {
        // Deriva lenta en forma de ocho, como una llama sostenida en la mano.
        target.x = r.width * (0.62 + Math.sin(t / 240) * 0.16);
        target.y = r.height * (0.42 + Math.sin(t / 120) * 0.1);
      }
      pos.x += (target.x - pos.x) * 0.075;
      pos.y += (target.y - pos.y) * 0.075;
      const flicker = 1 + Math.sin(t * 0.21) * 0.025 + Math.sin(t * 0.53) * 0.018;
      const radius = Math.max(r.width, r.height) * 0.36 * flicker;
      hero.style.setProperty("--tx", `${pos.x.toFixed(1)}px`);
      hero.style.setProperty("--ty", `${pos.y.toFixed(1)}px`);
      hero.style.setProperty("--tr", `${radius.toFixed(1)}px`);
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    io.observe(hero);
    hero.addEventListener("pointermove", onMove);
    window.addEventListener("resize", place);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      hero.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <>
      <div ref={ref} className="lp-hero__dark" aria-hidden="true" />
      <div className="lp-hero__glow" aria-hidden="true" />
    </>
  );
}
