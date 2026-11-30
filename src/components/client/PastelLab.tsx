"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { LabPainting } from "./CandleLab";

export type SwatchId = "rose" | "sky" | "cream" | "celadon";
export type Swatch = { id: SwatchId; name: string; hex: string };

/**
 * La paleta pastel (canvas 2D): permite transformar en vivo un cuadro rococó entre el contraste oscuro del
 * Barroco (0 %) y su luminosidad real aclarada con blanco (100 %), y aislar cada uno de los cuatro pigmentos
 * pastel (rosa empolvado, azul celeste, crema dorado y verde agua) directamente sobre los píxeles del cuadro.
 */
export function PastelLab({
  painting,
  label,
  hint,
  mixLabel,
  baroqueEnd,
  rococoEnd,
  allLabel,
  swatches,
}: {
  painting: LabPainting;
  label: string;
  hint: string;
  mixLabel: string;
  baroqueEnd: string;
  rococoEnd: string;
  allLabel: string;
  swatches: Swatch[];
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mix, setMix] = useState(100);
  const [active, setActive] = useState<SwatchId | null>(null);
  const [ready, setReady] = useState(false);
  const stateRef = useRef<{ mix: number; active: SwatchId | null }>({ mix: 100, active: null });
  const drawRef = useRef<() => void>(() => {});
  const interactedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const img = new Image();
    img.decoding = "async";
    let srcData: ImageData | null = null;
    let outData: ImageData | null = null;
    let raf = 0;

    const prepare = () => {
      if (!img.naturalWidth) return;
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      // Resolución cómoda para el procesado de píxeles en tiempo real (hasta 640 px de ancho).
      const w = Math.min(Math.max(Math.round(r.width * Math.min(window.devicePixelRatio || 1, 1.5)), 240), 640);
      const h = Math.round(w * (r.height / r.width));
      canvas.width = w;
      canvas.height = h;
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = w / h;
      const sw = cr > ir ? img.naturalWidth : img.naturalHeight * cr;
      const sh = cr > ir ? img.naturalWidth / cr : img.naturalHeight;
      const sx = (img.naturalWidth - sw) / 2;
      const sy = (img.naturalHeight - sh) * 0.45;
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
      srcData = ctx.getImageData(0, 0, w, h);
      outData = ctx.createImageData(w, h);
    };

    const matchesSwatch = (r: number, g: number, b: number, id: SwatchId) => {
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const d = max - min;
      const l = (max + min) / 510; // 0..1
      if (d < 8) return id === "cream" && l > 0.62 ? 0.55 : 0;
      let h = 0;
      if (max === r) h = ((g - b) / d) % 6;
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h = (h * 60 + 360) % 360;
      const s = d / (255 - Math.abs(2 * l * 255 - 255) || 1);

      switch (id) {
        case "rose": {
          // Rojos, corales y rosas empolvados (tonos de piel, vestidos, flores).
          const dist = Math.min(Math.abs(h - 10), Math.abs(h - 355), Math.abs(h - 360));
          return dist < 26 && s > 0.14 && l > 0.25 ? 1 - dist / 26 : 0;
        }
        case "sky": {
          // Azules celestes y grises azulados de cielo y seda.
          const dist = Math.abs(h - 205);
          return dist < 40 && s > 0.08 && l > 0.3 ? 1 - dist / 40 : 0;
        }
        case "cream": {
          // Ocre pálido, oro de moldura y sedas crema/marfil.
          const dist = Math.abs(h - 42);
          return dist < 24 && l > 0.46 ? 1 - dist / 24 : 0;
        }
        case "celadon": {
          // Verdes agua, follaje suave y olivas claros.
          const dist = Math.abs(h - 105);
          return dist < 44 && s > 0.08 && l > 0.18 ? 1 - dist / 44 : 0;
        }
      }
    };

    const render = () => {
      if (!srcData || !outData) return;
      const src = srcData.data;
      const dst = outData.data;
      const t = stateRef.current.mix / 100; // 0 = sombra barroca, 1 = luz rococó original
      const swatch = stateRef.current.active;
      const dark = 1 - t;
      // Gamma y caída de sombras para simular el claroscuro barroco cuando t → 0.
      const gamma = 1 + dark * 1.15;

      for (let i = 0; i < src.length; i += 4) {
        let r = src[i];
        let g = src[i + 1];
        let b = src[i + 2];

        if (dark > 0.001) {
          // Oscurece sombras con tinte cálido de tierra sombra (claroscuro barroco).
          const rn = Math.pow(r / 255, gamma) * 255;
          const gn = Math.pow(g / 255, gamma * 1.06) * 255;
          const bn = Math.pow(b / 255, gamma * 1.18) * 255;
          r = r * t + rn * dark;
          g = g * t + gn * dark;
          b = b * t + bn * dark;
        }

        if (swatch) {
          const hit = matchesSwatch(src[i], src[i + 1], src[i + 2], swatch);
          const lum = r * 0.299 + g * 0.587 + b * 0.114;
          const keep = Math.min(1, hit * 1.5);
          // Lo que no pertenece al pigmento queda como papel tenue; el pigmento elegido brilla intacto.
          const mutedR = lum * 0.72 + 52;
          const mutedG = lum * 0.68 + 46;
          const mutedB = lum * 0.68 + 46;
          r = mutedR * (1 - keep) + r * keep;
          g = mutedG * (1 - keep) + g * keep;
          b = mutedB * (1 - keep) + b * keep;
        }

        dst[i] = r;
        dst[i + 1] = g;
        dst[i + 2] = b;
        dst[i + 3] = 255;
      }
      ctx.putImageData(outData, 0, 0);
    };

    drawRef.current = render;

    img.onload = () => {
      prepare();
      render();
      setReady(true);
    };
    img.src = painting.src;

    const ro = new ResizeObserver(() => {
      prepare();
      render();
    });
    ro.observe(canvas);

    // Demostración suave al entrar en pantalla: sube de sombra barroca (15 %) a luz rococó (100 %).
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || reduced || interactedRef.current) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1600;
        const step = (now: number) => {
          if (interactedRef.current) return;
          const k = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - k, 3);
          const val = Math.round(15 + eased * 85);
          stateRef.current.mix = val;
          setMix(val);
          render();
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.35 }
    );
    io.observe(stage);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [painting.src]);

  const onMix = (val: number) => {
    interactedRef.current = true;
    stateRef.current.mix = val;
    setMix(val);
    drawRef.current();
  };

  const onSwatch = (id: SwatchId | null) => {
    interactedRef.current = true;
    const next = active === id ? null : id;
    stateRef.current.active = next;
    setActive(next);
    drawRef.current();
  };

  return (
    <div ref={stageRef} aria-label={label}>
      <div className="pl-stage" style={{ "--r": painting.ratio, "--media": painting.color } as CSSProperties}>
        {/* Respaldo estático siempre visible mientras carga o si el canvas no está disponible. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
        <img className="pl-stage__img" src={painting.src} srcSet={painting.srcSet} sizes="(min-width: 1024px) 44vw, 90vw" alt={painting.alt} />
        <canvas ref={canvasRef} className={`pl-stage__canvas${ready ? " is-ready" : ""}`} aria-hidden="true" />
      </div>

      <div className="pl-controls">
        <label className="pl-slider">
          <span className="pl-slider__ends">
            <span>{baroqueEnd}</span>
            <output aria-live="polite">
              {mixLabel} · {mix}%
            </output>
            <span>{rococoEnd}</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={mix}
            aria-label={mixLabel}
            onChange={(e) => onMix(Number(e.target.value))}
          />
        </label>

        <div className="pl-swatches" role="group" aria-label={mixLabel}>
          <button type="button" className="pl-swatch" aria-pressed={active === null} onClick={() => onSwatch(null)}>
            {allLabel}
          </button>
          {swatches.map((s) => (
            <button
              key={s.id}
              type="button"
              className="pl-swatch"
              aria-pressed={active === s.id}
              onClick={() => onSwatch(s.id)}
            >
              <span className="pl-swatch__dot" style={{ "--dot": s.hex } as CSSProperties} aria-hidden="true" />
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <p className="mm-lab__hint">{hint}</p>
      <p className="mm-credit mm-credit--below">{painting.credit}</p>
    </div>
  );
}
