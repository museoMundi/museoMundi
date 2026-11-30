"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { LabPainting } from "./CandleLab";

/**
 * El dibujo manda (canvas 2D): extrae los contornos reales de La muerte de Sócrates mediante un gradiente Sobel
 * sobre luminancia para mostrarla como un dibujo a tinta sobre papel verjurado (0 %), y funde progresivamente el
 * color del óleo terminado (100 %). Incluye un plano de geometría clásica superponible.
 */
export function LineLab({
  painting,
  label,
  hint,
  mixLabel,
  drawingEnd,
  oilEnd,
  gridLabel,
}: {
  painting: LabPainting;
  label: string;
  hint: string;
  mixLabel: string;
  drawingEnd: string;
  oilEnd: string;
  gridLabel: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mix, setMix] = useState(0);
  const [showGrid, setShowGrid] = useState(false);
  const [ready, setReady] = useState(false);
  const mixRef = useRef(0);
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
    let srcData: Uint8ClampedArray | null = null;
    let inkData: Uint8ClampedArray | null = null;
    let outImg: ImageData | null = null;
    let raf = 0;

    const prepare = () => {
      if (!img.naturalWidth) return;
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const w = Math.min(Math.max(Math.round(r.width * Math.min(window.devicePixelRatio || 1, 1.5)), 280), 720);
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

      const raw = ctx.getImageData(0, 0, w, h);
      srcData = raw.data;
      outImg = ctx.createImageData(w, h);

      // Precalcula la luminancia y el dibujo a tinta (Sobel) sobre papel verjurado cálido.
      const lum = new Float32Array(w * h);
      for (let i = 0, p = 0; i < lum.length; i++, p += 4) {
        lum[i] = srcData[p] * 0.299 + srcData[p + 1] * 0.587 + srcData[p + 2] * 0.114;
      }

      inkData = new Uint8ClampedArray(srcData.length);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const idx = y * w + x;
          const p = idx * 4;
          let mag = 0;
          if (x > 0 && x < w - 1 && y > 0 && y < h - 1) {
            const tl = lum[idx - w - 1];
            const tc = lum[idx - w];
            const tr = lum[idx - w + 1];
            const ml = lum[idx - 1];
            const mr = lum[idx + 1];
            const bl = lum[idx + w - 1];
            const bc = lum[idx + w];
            const br = lum[idx + w + 1];
            const gx = -tl - 2 * ml - bl + tr + 2 * mr + br;
            const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
            mag = Math.sqrt(gx * gx + gy * gy);
          }
          // Tinta grafito/sepia oscura en los contornos + ligero sombreado de grafito en las masas oscuras.
          const edge = Math.min(1, Math.max(0, (mag - 22) / 105));
          const shade = Math.max(0, (1 - lum[idx] / 255) * 0.16);
          const ink = Math.min(1, edge * 0.92 + shade);
          // Papel verjurado (#f3efe6) → tinta grafito (#1b1d22)
          inkData[p] = 243 * (1 - ink) + 27 * ink;
          inkData[p + 1] = 239 * (1 - ink) + 29 * ink;
          inkData[p + 2] = 230 * (1 - ink) + 34 * ink;
          inkData[p + 3] = 255;
        }
      }
    };

    const render = () => {
      if (!srcData || !inkData || !outImg) return;
      const t = mixRef.current / 100; // 0 = dibujo a tinta, 1 = óleo terminado
      const dst = outImg.data;
      const inv = 1 - t;
      for (let i = 0; i < dst.length; i += 4) {
        dst[i] = inkData[i] * inv + srcData[i] * t;
        dst[i + 1] = inkData[i + 1] * inv + srcData[i + 1] * t;
        dst[i + 2] = inkData[i + 2] * inv + srcData[i + 2] * t;
        dst[i + 3] = 255;
      }
      ctx.putImageData(outImg, 0, 0);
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

    // Demostración suave al entrar en pantalla: empieza en puro dibujo (0 %) y revela hasta 35 % para invitar a deslizar.
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      mixRef.current = 18;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMix(18);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || reduced || interactedRef.current) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1800;
        const step = (now: number) => {
          if (interactedRef.current) return;
          const k = Math.min(1, (now - t0) / dur);
          const eased = Math.sin(k * Math.PI); // sube hasta ~65 % y vuelve a ~18 % (dibujo visible)
          const val = Math.round(18 + eased * 48);
          mixRef.current = val;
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
    mixRef.current = val;
    setMix(val);
    drawRef.current();
  };

  return (
    <div ref={stageRef} aria-label={label}>
      <div className="ll-stage" style={{ "--r": painting.ratio, "--media": painting.color } as CSSProperties}>
        {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
        <img className="ll-stage__img" src={painting.src} srcSet={painting.srcSet} sizes="(min-width: 1024px) 46vw, 90vw" alt={painting.alt} />
        <canvas ref={canvasRef} className={`ll-stage__canvas${ready ? " is-ready" : ""}`} aria-hidden="true" />
        <svg className={`ll-stage__grid${showGrid ? " is-on" : ""}`} viewBox="0 0 600 395" preserveAspectRatio="none" aria-hidden="true">
          <line x1="20" y1="78" x2="580" y2="78" stroke="#1d3b66" strokeWidth="1.6" strokeDasharray="6 5" />
          <line x1="20" y1="322" x2="580" y2="322" stroke="#1d3b66" strokeWidth="1.6" strokeDasharray="6 5" />
          <line x1="300" y1="24" x2="300" y2="370" stroke="#8f2d24" strokeWidth="2" />
          <polygon points="300,72 178,322 422,322" fill="none" stroke="#8f2d24" strokeWidth="2.2" />
          <circle cx="300" cy="186" r="18" fill="none" stroke="#8f2d24" strokeWidth="2" />
        </svg>
      </div>

      <div className="ll-controls">
        <label className="ll-slider">
          <span className="ll-slider__ends">
            <span>{drawingEnd}</span>
            <output aria-live="polite">
              {mixLabel} · {mix}%
            </output>
            <span>{oilEnd}</span>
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

        <div className="ll-actions">
          <button
            type="button"
            className="ll-toggle"
            aria-pressed={showGrid}
            onClick={() => {
              interactedRef.current = true;
              setShowGrid((g) => !g);
            }}
          >
            {gridLabel}
          </button>
        </div>
      </div>

      <p className="mm-lab__hint">{hint}</p>
      <p className="mm-credit mm-credit--below">{painting.credit}</p>
    </div>
  );
}
