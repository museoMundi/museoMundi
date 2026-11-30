"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * Scroll suave editorial. Se desactiva con movimiento reducido y en pantallas táctiles (scroll nativo).
 *
 * Lenis vive en el layout y sobrevive a la navegación: guarda su propia posición y, si no se le avisa, devuelve
 * la página nueva a la altura de la anterior. Por eso, en cada cambio de ruta:
 *  - al entrar desde un enlace, la página empieza arriba;
 *  - al volver con atrás/adelante, se respeta la posición que restaura el navegador;
 *  - si la ruta lleva un #ancla, se deja que el navegador vaya a ella.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const popped = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const onPop = () => {
      popped.current = true;
    };
    window.addEventListener("popstate", onPop);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(pointer: coarse)").matches) {
      return () => window.removeEventListener("popstate", onPop);
    }
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: true });
    lenisRef.current = lenis;
    let id = requestAnimationFrame(function raf(t) {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    });
    return () => {
      window.removeEventListener("popstate", onPop);
      cancelAnimationFrame(id);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;

    // Posición guardada de cada página (en esta pestaña), para volver a ella con atrás/adelante.
    const key = `mm:scroll:${pathname}`;
    let saveId = 0;
    let leaving = false;
    const write = () => {
      try {
        sessionStorage.setItem(key, String(Math.round(window.scrollY)));
      } catch {}
    };
    const save = () => {
      cancelAnimationFrame(saveId);
      saveId = requestAnimationFrame(() => {
        // Al navegar, la página nueva sube al inicio antes de que cambie la URL: ese scroll ya no es de esta página.
        if (!leaving && location.pathname === pathname) write();
      });
    };
    // Al pulsar un enlace interno se guarda la posición exacta y se deja de escuchar.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      // Solo una navegación interna, en la misma pestaña, hacia otra página.
      if (!a || a.origin !== location.origin || a.pathname === location.pathname) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank") return;
      write();
      leaving = true;
      lenis?.stop();
    };
    document.addEventListener("click", onClick, true);

    const go = (y: number) => {
      window.scrollTo(0, y);
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(y, { immediate: true, force: true });
      }
    };

    // Next cambia de página dentro del propio evento popstate, antes de que llegue a este componente:
    // por eso se decide un fotograma después, cuando ya se sabe si fue atrás/adelante.
    let target: number | null = null;
    const decide = () => {
      const wasPop = popped.current;
      popped.current = false;
      target = 0;
      if (wasPop) {
        try {
          target = Number(sessionStorage.getItem(key)) || 0;
        } catch {}
      }
      return target;
    };

    // La página llega por partes (streaming) y el navegador o el router pueden moverla mientras tanto:
    // durante ~0,7 s se vuelve a la posición de destino en cada fotograma, salvo que la persona ya esté desplazándose.
    let id = 0;
    let userMoved = false;
    const stopHolding = () => (userMoved = true);
    const userEvents = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    userEvents.forEach((ev) => window.addEventListener(ev, stopHolding, { passive: true, once: true }));
    const until = performance.now() + 700;
    const settle = (now: number) => {
      if (location.hash) return;
      const y = target ?? decide();
      lenis?.start();
      const reachable = document.documentElement.scrollHeight - window.innerHeight >= y - 2;
      if (!userMoved && Math.abs(window.scrollY - y) > 1) go(y);
      if (!userMoved && (now < until || (!reachable && now < until + 1500))) id = requestAnimationFrame(settle);
      else window.addEventListener("scroll", save, { passive: true });
    };
    id = requestAnimationFrame(settle);

    return () => {
      cancelAnimationFrame(id);
      cancelAnimationFrame(saveId);
      userEvents.forEach((ev) => window.removeEventListener(ev, stopHolding));
      window.removeEventListener("scroll", save);
      document.removeEventListener("click", onClick, true);
    };
  }, [pathname]);

  return null;
}
