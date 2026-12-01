"use client";

import { useEffect, useRef } from "react";

/**
 * Antorcha de la portada: la cueva está a oscuras y la luz sigue al puntero, como quien entra con una llama.
 * En pantallas táctiles, tocar la pared lleva la luz hasta el dedo. Mientras nadie la mueve, la luz deriva despacio
 * sobre las manos de la pared; el titular queda en la sombra, siempre legible.
 * Escribe --tx, --ty y --tr en su elemento padre (el escenario de la cueva); el dibujo lo hace el CSS
 * (.lp-cave__dark / __glow / __title) y, si hay WebGL2, HeroRelief.
 */
export function HeroTorch() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = ref.current?.parentElement;
    if (!stage) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pos = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let lastMove = -Infinity;
    let raf = 0;
    let t = 0;

    // Centro de la deriva: sobre las manos, lejos del titular (que vive en la sombra, a la izquierda o abajo).
    const home = (r: DOMRect) => {
      const narrow = r.width < 768;
      return { x: r.width * (narrow ? 0.55 : 0.68), y: r.height * (narrow ? 0.3 : 0.44) };
    };
    const place = () => {
      const h = home(stage.getBoundingClientRect());
      pos.x = target.x = h.x;
      pos.y = target.y = h.y;
    };
    place();

    const aim = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      lastMove = performance.now();
      stage.classList.add("is-lit");
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "touch") aim(e);
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") aim(e);
    };

    const loop = (now: number) => {
      t += 1;
      const r = stage.getBoundingClientRect();
      if (now - lastMove > 3000) {
        // Deriva lenta en forma de ocho, como una llama sostenida en la mano.
        const h = home(r);
        target.x = h.x + r.width * Math.sin(t / 260) * 0.14;
        target.y = h.y + r.height * Math.sin(t / 130) * 0.12;
      }
      pos.x += (target.x - pos.x) * 0.075;
      pos.y += (target.y - pos.y) * 0.075;
      const flicker = 1 + Math.sin(t * 0.21) * 0.025 + Math.sin(t * 0.53) * 0.018;
      const radius = Math.max(r.width, r.height) * (r.width < 768 ? 0.5 : 0.34) * flicker;
      stage.style.setProperty("--tx", `${pos.x.toFixed(1)}px`);
      stage.style.setProperty("--ty", `${pos.y.toFixed(1)}px`);
      stage.style.setProperty("--tr", `${radius.toFixed(1)}px`);
      raf = requestAnimationFrame(loop);
    };

    // Solo mientras la cueva se ve (el escenario está anclado; lo que sale de pantalla es el contenedor alto).
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(loop);
    });
    io.observe(stage.parentElement ?? stage);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("resize", place);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <>
      <div ref={ref} className="lp-cave__dark" aria-hidden="true" />
      <div className="lp-cave__glow" aria-hidden="true" />
    </>
  );
}
