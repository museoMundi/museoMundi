"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Pantalla de carga de la portada: en la oscuridad, una mano real de la Cueva de las Manos aparece como pigmento
 * soplado (SprayReveal, en el marcado del servidor) mientras carga la cueva. Se va cuando la primera pared ya está
 * descargada (mínimo 1,6 s para que se vea el gesto, máximo 4 s para no retener a nadie).
 * Solo una vez por sesión: al volver a la portada, un script en línea marca <html class="mm-seen"> y no se muestra.
 * Sin JavaScript, una animación CSS la retira sola a los 3,5 s.
 */
export function HomeLoader({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"on" | "done" | "gone">("on");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("mm:loaded") === "1";
      sessionStorage.setItem("mm:loaded", "1");
    } catch {}
    if (seen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- dato externo (sessionStorage) leído una sola vez
      setState("gone");
      return;
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const min = reduced ? 500 : 1600;
    const start = performance.now();
    let timer = 0;
    const finish = () => {
      window.clearTimeout(timer);
      const wait = Math.max(0, min - (performance.now() - start));
      timer = window.setTimeout(() => setState("done"), wait);
    };
    const img = document.querySelector<HTMLImageElement>(".lp-cave__wall img");
    if (!img || img.complete) finish();
    else {
      img.addEventListener("load", finish, { once: true });
      img.addEventListener("error", finish, { once: true });
    }
    const max = window.setTimeout(() => setState("done"), 4000);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(max);
    };
  }, []);

  useEffect(() => {
    // Al irse, deja marcado <html> para que volver a la portada (navegando dentro del sitio) no la repita.
    if (state === "gone") document.documentElement.classList.add("mm-seen");
    if (state !== "done") return;
    const t = window.setTimeout(() => setState("gone"), 900);
    return () => window.clearTimeout(t);
  }, [state]);

  if (state === "gone") return null;
  return (
    <div ref={ref} className={`lp-loader${state === "done" ? " is-done" : ""}`} aria-hidden="true">
      {children}
    </div>
  );
}
