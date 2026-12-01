"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Rect = { x: number; y: number; w: number; h: number };
type Photo = { src: string; ratio: number; color: string; seal: Rect; print: Rect; credit: string; alt: string };

/**
 * Laboratorio de Mesopotamia: hacer rodar un sello cilíndrico sobre la arcilla.
 * Las dos piezas salen de la misma foto del Met (el sello de lapislázuli y su impresión moderna, uno junto al otro):
 * el sello es el rodillo; la impresión, lo que va apareciendo detrás de él. Al pasar de una vuelta, la escena se repite.
 * Arrastrar, flechas (Mayús para pasos largos) o el control deslizante. Al aparecer, el sello rueda solo una vez.
 */
export function CylinderSealLab({
  photo,
  label,
  hint,
  sealLabel,
  turnLabel,
  resetLabel,
  progressLabel,
}: {
  photo: Photo;
  label: string;
  hint: string;
  sealLabel: string;
  turnLabel: string;
  resetLabel: string;
  progressLabel: string;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);
  const [rawX, setX] = useState(0);
  const touched = useRef(false);
  const drag = useRef<{ start: number; from: number } | null>(null);

  // Proporciones: la tira de arcilla tiene la altura de la impresión; cada vuelta mide lo que mide la impresión entera.
  const stripH = Math.round(Math.min(220, width * 0.3));
  const turnW = Math.round(stripH * ((photo.print.w * photo.ratio) / photo.print.h));
  const sealW = Math.round(stripH * ((photo.seal.w * photo.ratio) / photo.seal.h));
  const max = Math.max(0, width - sealW);
  const turns = Math.ceil(max / turnW) + 1;
  // La posición nunca pasa del ancho actual (la pantalla puede haber cambiado de tamaño).
  const x = Math.min(rawX, max);
  // La demostración lee las medidas del momento, no las del primer render.
  const dims = useRef({ max, turnW });
  useEffect(() => {
    dims.current = { max, turnW };
  });

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Demostración: al entrar en pantalla, el sello rueda una vuelta y media (si nadie lo ha tocado).
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setX(Math.round(dims.current.turnW * 1.5));
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const target = Math.min(dims.current.max, dims.current.turnW * 1.5);
      const start = performance.now() + 400;
      const step = (now: number) => {
        if (touched.current) return;
        const t = Math.min(1, Math.max(0, (now - start) / 2600));
        const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        setX(Math.round(target * e));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const move = (to: number) => {
    touched.current = true;
    setX(Math.round(Math.min(max, Math.max(0, to))));
  };

  const bg = (r: Rect, h: number): CSSProperties => {
    // Recorta un rectángulo de la foto: la foto entera se escala para que el recorte mida h de alto.
    const imgH = h / r.h;
    const imgW = imgH * photo.ratio;
    return {
      backgroundImage: `url(${photo.src})`,
      backgroundSize: `${imgW}px ${imgH}px`,
      backgroundPosition: `${-r.x * imgW}px ${-r.y * imgH}px`,
      backgroundRepeat: "no-repeat",
    };
  };

  const printed = Math.min(1, (x + sealW / 2) / Math.max(1, width));

  return (
    <>
      <div
        ref={stage}
        className="mm-lab__stage sl-stage"
        role="group"
        aria-label={label}
        style={{ "--strip": `${stripH}px`, "--media": photo.color } as CSSProperties}
      >
        <div className="sl-clay" style={{ height: stripH }}>
          {/* Lo impreso: la escena repetida vuelta a vuelta, descubierta solo hasta donde ha pasado el sello. */}
          <div className="sl-print" style={{ clipPath: `inset(0 ${Math.max(0, width - x - sealW / 2)}px 0 0)` }} aria-hidden="true">
            {Array.from({ length: turns }, (_, i) => (
              <span key={i} className="sl-turn" style={{ left: i * turnW, width: turnW, ...bg(photo.print, stripH) }} />
            ))}
          </div>
          {/* Dónde empieza cada vuelta: aparece cuando el sello ya ha pasado por ahí. */}
          <div className="sl-marks" aria-hidden="true">
            {Array.from({ length: turns - 1 }, (_, k) => {
              const i = k + 1;
              return (
                <span key={i} className={`sl-turn__mark${x + sealW / 2 > i * turnW ? " is-on" : ""}`} style={{ left: i * turnW }}>
                  {turnLabel.replace("{n}", String(i + 1))}
                </span>
              );
            })}
          </div>
          {/* El sello: arrastrable y con teclado. */}
          <div
            className="sl-seal"
            role="slider"
            tabIndex={0}
            aria-label={sealLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(printed * 100)}
            aria-valuetext={`${progressLabel}: ${Math.round(printed * 100)} %`}
            style={{ width: sealW, height: stripH, translate: `${x}px 0`, ...bg(photo.seal, stripH) }}
            onPointerDown={(e) => {
              (e.target as HTMLElement).setPointerCapture(e.pointerId);
              drag.current = { start: e.clientX, from: x };
            }}
            onPointerMove={(e) => {
              if (drag.current) move(drag.current.from + e.clientX - drag.current.start);
            }}
            onPointerUp={() => (drag.current = null)}
            onPointerCancel={() => (drag.current = null)}
            onKeyDown={(e) => {
              const step = e.shiftKey ? turnW / 2 : turnW / 10;
              if (e.key === "ArrowRight" || e.key === "ArrowUp") move(x + step);
              else if (e.key === "ArrowLeft" || e.key === "ArrowDown") move(x - step);
              else if (e.key === "Home") move(0);
              else if (e.key === "End") move(max);
              else return;
              e.preventDefault();
            }}
          >
            {/* El giro del cilindro: una franja de luz que corre por su superficie al rodar. */}
            <span className="sl-seal__shine" style={{ backgroundPositionX: `${(-x * 1.4) % 200}%` }} aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="mm-lab__foot">
        <p className="mm-lab__hint">{hint}</p>
        <div className="mm-lab__controls">
          <button type="button" className="mm-btn mm-btn--text" onClick={() => move(0)}>
            {resetLabel}
          </button>
        </div>
      </div>
      <p className="mm-credit cl-credit">{photo.credit}</p>
    </>
  );
}
