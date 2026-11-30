"use client";

import { useEffect, useRef, useState } from "react";
import type { LabPainting } from "./CandleLab";

interface Props {
  boccioni: LabPainting;
  stella: LabPainting;
  label: string;
  hint: string;
  speedLabel: string;
  speedStill: string;
  speedFast: string;
  forceLabel: string;
  boccioniLabel: string;
  stellaLabel: string;
}

/**
 * El rastro del movimiento (SpeedLab): superpone en Canvas2D múltiples estelas
 * cronofotográficas desplazadas y diagonales de fuerza (linee-forza) sobre
 * Dinamismo de un ciclista de Boccioni y Batalla de luces de Joseph Stella.
 */
export function SpeedLab({
  boccioni,
  stella,
  label,
  hint,
  speedLabel,
  speedStill,
  speedFast,
  forceLabel,
  boccioniLabel,
  stellaLabel,
}: Props) {
  const [work, setWork] = useState<"boccioni" | "stella">("boccioni");
  const [speed, setSpeed] = useState(65);
  const [forces, setForces] = useState(55);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgVersion, setImgVersion] = useState(0);

  const painting = work === "boccioni" ? boccioni : stella;

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (cancelled) return;
      imgRef.current = img;
      setImgVersion((n) => n + 1);
    };
    img.src = painting.src;
    return () => {
      cancelled = true;
    };
  }, [painting.src]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!stage || !canvas || !img || !img.naturalWidth || !img.naturalHeight) return;

    const draw = () => {
      const rect = stage.getBoundingClientRect();
      const cssW = Math.round(rect.width);
      const cssH = Math.round(rect.height);
      if (!cssW || !cssH) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(cssW * dpr));
      const h = Math.max(1, Math.round(cssH * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#15181e";
      ctx.fillRect(0, 0, w, h);

      // Cover crop centrado
      const ir = img.naturalWidth / img.naturalHeight;
      const ar = w / h;
      let sx = 0;
      let sy = 0;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      if (ir > ar) {
        sw = sh * ar;
        sx = (img.naturalWidth - sw) / 2;
      } else {
        sh = sw / ar;
        sy = (img.naturalHeight - sh) / 2;
      }

      const s = speed / 100;
      const f = forces / 100;

      // 1. Estelas cronofotográficas (copias desplazadas hacia atrás en diagonal)
      const echoes = s === 0 ? 0 : 2 + Math.round(s * 5);
      for (let i = echoes; i >= 1; i--) {
        const frac = i / (echoes + 1);
        const dx = -frac * s * w * 0.16;
        const dy = frac * s * h * 0.05;
        ctx.save();
        ctx.globalAlpha = 0.16 + (1 - frac) * 0.24;
        ctx.transform(1, 0, -s * 0.08 * frac, 1, dx, dy);
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
        ctx.restore();
      }

      // 2. Plano principal con leve inclinación cinética
      ctx.save();
      ctx.globalAlpha = 0.92;
      ctx.filter = `contrast(${(1 + s * 0.16).toFixed(2)}) saturate(${(1 + s * 0.18).toFixed(2)})`;
      ctx.transform(1, 0, -s * 0.04, 1, s * w * 0.02, 0);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
      ctx.filter = "none";
      ctx.restore();

      // 3. Líneas de fuerza (linee-forza): cuñas y vectores diagonales cortando el aire
      if (f > 0) {
        ctx.save();
        const count = 7 + Math.round(f * 10);
        for (let i = 0; i < count; i++) {
          const t = i / count;
          const yStart = h * (0.08 + t * 0.86);
          const xStart = w * (-0.05 + (i % 3) * 0.12);
          const len = w * (0.45 + f * 0.65);
          const rise = -len * 0.24;

          ctx.strokeStyle =
            i % 3 === 0
              ? `rgba(232, 74, 31, ${(0.28 + f * 0.48).toFixed(2)})`
              : i % 3 === 1
                ? `rgba(240, 179, 35, ${(0.24 + f * 0.45).toFixed(2)})`
                : `rgba(66, 165, 197, ${(0.22 + f * 0.42).toFixed(2)})`;
          ctx.lineWidth = Math.max(1, (1 + (i % 3) * 0.9) * dpr);
          ctx.beginPath();
          ctx.moveTo(xStart, yStart);
          ctx.lineTo(xStart + len, yStart + rise);
          ctx.stroke();
        }
        ctx.restore();
      }
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [imgVersion, speed, forces]);

  return (
    <div className="ft-lab" role="region" aria-label={label}>
      <div className="ft-lab__top">
        <div className="ft-lab__switch" role="group" aria-label={label}>
          <button type="button" className="ft-chip" aria-pressed={work === "boccioni"} onClick={() => setWork("boccioni")}>
            {boccioniLabel}
          </button>
          <button type="button" className="ft-chip" aria-pressed={work === "stella"} onClick={() => setWork("stella")}>
            {stellaLabel}
          </button>
        </div>
      </div>

      <div className="ft-lab__stage" ref={stageRef}>
        <canvas ref={canvasRef} className="ft-lab__canvas" aria-label={painting.alt} />
        <p className="ft-lab__hint" aria-hidden="true">
          {hint}
        </p>
      </div>

      <div className="ft-lab__controls">
        <div className="ft-lab__control">
          <div className="ft-lab__label">
            <label htmlFor="ft-speed">{speedLabel}</label>
            <output htmlFor="ft-speed">{speed}%</output>
          </div>
          <input
            id="ft-speed"
            type="range"
            min={0}
            max={100}
            step={5}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
          <div className="ft-lab__ends" aria-hidden="true">
            <span>{speedStill}</span>
            <span>{speedFast}</span>
          </div>
        </div>

        <div className="ft-lab__control">
          <div className="ft-lab__label">
            <label htmlFor="ft-forces">{forceLabel}</label>
            <output htmlFor="ft-forces">{forces}%</output>
          </div>
          <input
            id="ft-forces"
            type="range"
            min={0}
            max={100}
            step={5}
            value={forces}
            onChange={(e) => setForces(Number(e.target.value))}
          />
        </div>
      </div>

      <p className="ft-lab__credit">{painting.credit}</p>
    </div>
  );
}
