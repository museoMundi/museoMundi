"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { LabPainting } from "./CandleLab";

/**
 * El fondo de oro (canvas 2D): sobre el icono bizantino de la Virgen Hodegetria, detecta las zonas
 * de pan de oro y crisografía (tonos cálidos dorados) y proyecta un brillo metálico direccional con
 * micro-facetas de tesela al inclinar la luz. Al apagar el brillo metálico, se ve cómo el oro plano
 * pierde la vida que tenía en la iglesia.
 */
export function GoldLab({
  painting,
  label,
  hint,
  angleLabel,
  leftEnd,
  rightEnd,
  goldOn,
  goldOff,
}: {
  painting: LabPainting;
  label: string;
  hint: string;
  angleLabel: string;
  leftEnd: string;
  rightEnd: string;
  goldOn: string;
  goldOff: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [angle, setAngle] = useState(35); // -100..100
  const [livingGold, setLivingGold] = useState(true);
  const [ready, setReady] = useState(false);
  const stateRef = useRef({ angle: 35, livingGold: true });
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
    let goldMask: Float32Array | null = null;
    let outImg: ImageData | null = null;
    let raf = 0;

    const prepare = () => {
      if (!img.naturalWidth) return;
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const w = Math.min(Math.max(Math.round(r.width * Math.min(window.devicePixelRatio || 1, 1.5)), 240), 560);
      const h = Math.round(w * (r.height / r.width));
      canvas.width = w;
      canvas.height = h;
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = w / h;
      const sw = cr > ir ? img.naturalWidth : img.naturalHeight * cr;
      const sh = cr > ir ? img.naturalWidth / cr : img.naturalHeight;
      const sx = (img.naturalWidth - sw) / 2;
      const sy = (img.naturalHeight - sh) * 0.3;
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);

      const raw = ctx.getImageData(0, 0, w, h);
      srcData = raw.data;
      outImg = ctx.createImageData(w, h);
      goldMask = new Float32Array(w * h);

      // Identifica zonas de pan de oro / ocre cálido brillante (R > G > B y alta calidez).
      for (let i = 0, p = 0; i < goldMask.length; i++, p += 4) {
        const r0 = srcData[p];
        const g0 = srcData[p + 1];
        const b0 = srcData[p + 2];
        const lum = (r0 * 0.299 + g0 * 0.587 + b0 * 0.114) / 255;
        const warm = (r0 - b0) / 255;
        const yellow = Math.max(0, 1 - Math.abs((g0 - b0) / (r0 - b0 + 1) - 0.68) * 2.4);
        const isGold = r0 > g0 && g0 > b0 && warm > 0.16 && lum > 0.24 ? Math.min(1, warm * 2.4 * yellow) : 0;
        goldMask[i] = isGold;
      }
    };

    const render = () => {
      if (!srcData || !goldMask || !outImg) return;
      const w = canvas.width;
      const h = canvas.height;
      const dst = outImg.data;
      const a = stateRef.current.angle / 100; // -1..1
      const alive = stateRef.current.livingGold;
      const lx = 0.5 + a * 0.42;
      const ly = 0.28 + Math.abs(a) * 0.12;

      for (let y = 0; y < h; y++) {
        const ny = y / h;
        const ty = Math.floor(y / 6);
        for (let x = 0; x < w; x++) {
          const idx = y * w + x;
          const p = idx * 4;
          const r = srcData[p];
          const g = srcData[p + 1];
          const b = srcData[p + 2];
          const m = goldMask[idx];

          if (m > 0.02) {
            if (alive) {
              const nx = x / w;
              // Faceta pseudoaleatoria por micro-tesela (6x6 px) que responde al ángulo de la luz.
              const tx = Math.floor(x / 6);
              const facet = Math.sin(tx * 12.9898 + ty * 78.233 + a * 6.2) * 0.5 + 0.5;
              const dist = Math.hypot((nx - lx) * 1.15, ny - ly);
              const sheen = Math.max(0, 1 - dist * 1.35);
              const glint = (sheen * sheen * 0.85 + facet * sheen * 0.35) * m;
              dst[p] = Math.min(255, r + glint * 115);
              dst[p + 1] = Math.min(255, g + glint * 92);
              dst[p + 2] = Math.min(255, b + glint * 34);
            } else {
              // Sin brillo metálico: ocre apagado y mate para mostrar el contraste.
              const flat = m * 0.32;
              dst[p] = r * (1 - flat) + 128 * flat;
              dst[p + 1] = g * (1 - flat) + 106 * flat;
              dst[p + 2] = b * (1 - flat) + 74 * flat;
            }
          } else {
            dst[p] = r;
            dst[p + 1] = g;
            dst[p + 2] = b;
          }
          dst[p + 3] = 255;
        }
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

    // Demostración suave al entrar en pantalla: la luz cruza despacio el fondo de oro.
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || reduced || interactedRef.current) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 2000;
        const step = (now: number) => {
          if (interactedRef.current) return;
          const k = Math.min(1, (now - t0) / dur);
          const val = Math.round(-65 + (1 - Math.pow(1 - k, 3)) * 100);
          stateRef.current.angle = val;
          setAngle(val);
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

  const setNewAngle = (val: number) => {
    interactedRef.current = true;
    stateRef.current.angle = val;
    setAngle(val);
    drawRef.current();
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" && e.buttons === 0) return;
    const r = e.currentTarget.getBoundingClientRect();
    const norm = ((e.clientX - r.left) / r.width) * 2 - 1;
    setNewAngle(Math.round(Math.max(-100, Math.min(100, norm * 100))));
  };

  const toggleGold = (val: boolean) => {
    interactedRef.current = true;
    stateRef.current.livingGold = val;
    setLivingGold(val);
    drawRef.current();
  };

  return (
    <div ref={stageRef} aria-label={label}>
      <div
        className="gl-stage"
        style={{ "--r": painting.ratio, "--media": painting.color } as CSSProperties}
        onPointerMove={onPointerMove}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
        <img className="gl-stage__img" src={painting.src} srcSet={painting.srcSet} sizes="(min-width: 1024px) 42vw, 90vw" alt={painting.alt} />
        <canvas ref={canvasRef} className={`gl-stage__canvas${ready ? " is-ready" : ""}`} aria-hidden="true" />
      </div>

      <div className="gl-controls">
        <label className="gl-slider">
          <span className="gl-slider__ends">
            <span>{leftEnd}</span>
            <output aria-live="polite">
              {angleLabel} · {angle > 0 ? `+${angle}°` : `${angle}°`}
            </output>
            <span>{rightEnd}</span>
          </span>
          <input
            type="range"
            min={-100}
            max={100}
            step={1}
            value={angle}
            aria-label={angleLabel}
            onChange={(e) => setNewAngle(Number(e.target.value))}
          />
        </label>

        <div className="gl-actions" role="group" aria-label={angleLabel}>
          <button type="button" className="gl-btn" aria-pressed={livingGold} onClick={() => toggleGold(true)}>
            {goldOn}
          </button>
          <button type="button" className="gl-btn" aria-pressed={!livingGold} onClick={() => toggleGold(false)}>
            {goldOff}
          </button>
        </div>
      </div>

      <p className="mm-lab__hint">{hint}</p>
      <p className="mm-credit mm-credit--below">{painting.credit}</p>
    </div>
  );
}
