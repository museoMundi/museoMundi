"use client";

import { useEffect } from "react";

/**
 * Efectos ligados al scroll que dependen de la VELOCIDAD (con Lenis o con el scroll nativo).
 * Cada efecto se aplica directamente sobre su elemento, nunca con una variable en la raíz,
 * para no recalcular los estilos de toda la página en cada fotograma.
 *
 *  data-fx="lean"     se inclina hacia donde vas, como una cinta que se arrastra (skewX).
 *  data-fx="vignette" se oscurece al bajar rápido y vuelve a la calma al detenerte (opacity).
 *  data-fx="drift"    la imagen se desplaza dentro de su marco (la ventana se mueve, el cuadro no).
 *
 * Con movimiento reducido no se monta nada: todo queda en reposo.
 */
export function ScrollFX() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lean = [...document.querySelectorAll<HTMLElement>('[data-fx~="lean"]')];
    const vignette = [...document.querySelectorAll<HTMLElement>('[data-fx~="vignette"]')];
    const drift = [...document.querySelectorAll<HTMLElement>('[data-fx~="drift"]')]
      .map((el) => ({ el, img: el.querySelector<HTMLImageElement>("img") }))
      .filter((d): d is { el: HTMLElement; img: HTMLImageElement } => !!d.img);

    let lastY = window.scrollY;
    let velocity = 0; // px por fotograma, suavizado
    let raf = 0;
    let running = false;

    const progress = (el: HTMLElement, vh: number) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) return null;
      return Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
    };

    const frame = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      // Suavizado exponencial: la inclinación crece y se calma sin saltos.
      velocity += (y - lastY - velocity) * 0.18;
      lastY = y;
      const v = Math.max(-1, Math.min(1, velocity / 60)); // -1 … 1

      for (const el of lean) el.style.transform = `skewX(${(-v * 9).toFixed(2)}deg)`;
      for (const el of vignette) el.style.opacity = Math.min(1, Math.abs(v) * 1.6).toFixed(3);
      for (const { el, img } of drift) {
        const p = progress(el, vh);
        if (p !== null) img.style.translate = `0 ${((p - 0.5) * -10).toFixed(2)}%`;
      }

      // Se detiene solo cuando el scroll y la inercia se han calmado.
      if (Math.abs(velocity) > 0.05) raf = requestAnimationFrame(frame);
      else {
        running = false;
        for (const el of lean) el.style.transform = "";
        for (const el of vignette) el.style.opacity = "0";
      }
    };

    const kick = () => {
      if (running) return;
      running = true;
      lastY = lastY || window.scrollY;
      raf = requestAnimationFrame(frame);
    };

    // Primer cálculo de posiciones (sin scroll todavía).
    running = true;
    raf = requestAnimationFrame(frame);
    window.addEventListener("scroll", kick, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
    };
  }, []);
  return null;
}
