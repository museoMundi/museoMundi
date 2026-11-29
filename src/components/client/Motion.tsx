"use client";

import { useEffect } from "react";

/**
 * Motor de movimiento de la página, sin dependencias:
 *
 * 1. Entradas: .mm-reveal, .mm-mask y [data-split] reciben .is-in cuando su borde superior entra en el 88 % de la
 *    pantalla, o si ya quedaron por encima (un scroll rápido no deja nada sin revelar).
 * 2. Progreso: cada [data-progress] recibe la variable CSS --p (0 → 1) y el CSS decide qué mover.
 *    - "view": desde que asoma por abajo hasta que sale por arriba.
 *    - "read": mientras cruza la franja de lectura (del 90 % al 35 % de la pantalla).
 *    - "exit": desde que su borde superior toca el techo hasta que sale entero (hero).
 *    - "pin":  contenedor alto con hijo sticky; además recibe --overflow (cuánto debe desplazarse [data-track]).
 *    Con data-steps="n", además recibe data-step (0 … n-1) según el tramo de avance.
 *
 * Con movimiento reducido todo se revela de entrada y no se calcula --p: el CSS usa los valores de reposo.
 */
export function Motion() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pending: Element[] = [];
    let tracked: HTMLElement[] = [];
    const seen = new WeakSet<Element>();

    const scan = () => {
      document.querySelectorAll(".mm-reveal, .mm-mask, [data-split]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (reduced) el.classList.add("is-in");
        else pending.push(el);
      });
      if (!reduced) {
        tracked = [...document.querySelectorAll<HTMLElement>("[data-progress]")];
        measure();
      }
    };

    const measure = () => {
      for (const el of tracked) {
        if (el.dataset.progress !== "pin") continue;
        const track = el.querySelector<HTMLElement>("[data-track]");
        if (track) el.style.setProperty("--overflow", `${Math.max(0, track.scrollWidth - track.clientWidth)}px`);
      }
    };

    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;

      if (pending.length) {
        pending = pending.filter((el) => {
          if (el.getBoundingClientRect().top > vh * 0.88) return true;
          el.classList.add("is-in");
          return false;
        });
      }

      for (const el of tracked) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue; // lejos: no tocar
        let p: number;
        switch (el.dataset.progress) {
          case "read":
            p = (vh * 0.9 - r.top) / (vh * 0.55);
            break;
          case "exit":
            p = -r.top / r.height;
            break;
          case "pin":
            p = -r.top / Math.max(1, r.height - vh);
            break;
          default:
            p = (vh - r.top) / (vh + r.height);
        }
        const clamped = Math.min(1, Math.max(0, p));
        el.style.setProperty("--p", clamped.toFixed(4));
        // Secciones por pasos (data-steps="3"): data-step dice cuál toca según el avance.
        const steps = Number(el.dataset.steps);
        if (steps) {
          const step = String(Math.min(steps - 1, Math.floor(clamped * steps)));
          if (el.dataset.step !== step) el.dataset.step = step;
        }
      }
    };
    const request = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    scan();
    update();

    // El contenido puede llegar en streaming: volver a buscar cuando cambie el DOM.
    let frame = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        scan();
        update();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    const onResize = () => {
      measure();
      request();
    };
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      mo.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return null;
}
