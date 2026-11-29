"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Scroll suave editorial. Se desactiva con movimiento reducido y en pantallas táctiles (scroll nativo). */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(pointer: coarse)").matches) return;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: true });
    let id = requestAnimationFrame(function raf(t) {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);
  return null;
}
