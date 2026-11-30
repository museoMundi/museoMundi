"use client";

import { useEffect, useRef, useState } from "react";
import type { LabPainting } from "./CandleLab";

type MoodId = "original" | "scream" | "rider";

interface Props {
  marc: LabPainting;
  munch: LabPainting;
  label: string;
  hint: string;
  warpLabel: string;
  warpCalm: string;
  warpIntense: string;
  woodcutLabel: string;
  originalLabel: string;
  screamLabel: string;
  riderLabel: string;
  marcLabel: string;
  munchLabel: string;
}

/**
 * La mirada que deforma (DistortLab): en Canvas2D aplica ondulación psicológica por franjas,
 * contraste xilográfico estilo Die Brücke y clima cromático (Original / Angustia / Jinete Azul)
 * sobre El molino embrujado de Franz Marc y El grito de Edvard Munch.
 */
export function DistortLab({
  marc,
  munch,
  label,
  hint,
  warpLabel,
  warpCalm,
  warpIntense,
  woodcutLabel,
  originalLabel,
  screamLabel,
  riderLabel,
  marcLabel,
  munchLabel,
}: Props) {
  const [work, setWork] = useState<"marc" | "munch">("marc");
  const [warp, setWarp] = useState(35);
  const [woodcut, setWoodcut] = useState(25);
  const [mood, setMood] = useState<MoodId>("original");

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgVersion, setImgVersion] = useState(0);

  const painting = work === "marc" ? marc : munch;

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

      ctx.fillStyle = "#12141a";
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
        sy = (img.naturalHeight - sh) * 0.35;
      }

      // Contraste xilográfico + clima emocional via ctx.filter
      const contrast = (1 + (woodcut / 100) * 1.15).toFixed(2);
      const sat = mood === "original" ? (1 + (woodcut / 100) * 0.35).toFixed(2) : "1.35";
      ctx.filter = `contrast(${contrast}) saturate(${sat})`;

      // Dibujo por franjas horizontales con onda sinusoidal (efecto vértigo / cielo de Munch)
      const amp = (warp / 100) * (w * 0.045);
      const strips = Math.min(140, Math.max(40, Math.round(h / 4)));
      const dstStep = h / strips;
      const srcStep = sh / strips;

      for (let i = 0; i < strips; i++) {
        const ny = i / strips;
        const offsetX = Math.sin(ny * Math.PI * 3.5) * amp + Math.cos(ny * Math.PI * 7) * (amp * 0.28);
        ctx.drawImage(
          img,
          sx,
          sy + i * srcStep,
          sw,
          srcStep + 1,
          offsetX - amp * 0.6,
          i * dstStep,
          w + amp * 1.2,
          dstStep + 1,
        );
      }

      ctx.filter = "none";

      // Clima cromático superpuesto
      if (mood === "scream") {
        ctx.save();
        ctx.globalCompositeOperation = "multiply";
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "rgba(214, 59, 47, 0.72)");
        g.addColorStop(0.5, "rgba(232, 185, 35, 0.35)");
        g.addColorStop(1, "rgba(18, 22, 42, 0.85)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      } else if (mood === "rider") {
        ctx.save();
        ctx.globalCompositeOperation = "color";
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, "rgba(24, 78, 168, 0.68)");
        g.addColorStop(0.55, "rgba(47, 154, 140, 0.42)");
        g.addColorStop(1, "rgba(232, 185, 35, 0.52)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }

      // Viñeta nocturna sutil
      const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.24, w / 2, h / 2, w * 0.75);
      vig.addColorStop(0, "rgba(18, 20, 26, 0)");
      vig.addColorStop(1, `rgba(18, 20, 26, ${0.28 + (woodcut / 100) * 0.35})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [imgVersion, warp, woodcut, mood]);

  return (
    <div className="ex-lab" role="region" aria-label={label}>
      <div className="ex-lab__top">
        <div className="ex-lab__switch" role="group" aria-label={label}>
          <button type="button" className="ex-chip" aria-pressed={work === "marc"} onClick={() => setWork("marc")}>
            {marcLabel}
          </button>
          <button type="button" className="ex-chip" aria-pressed={work === "munch"} onClick={() => setWork("munch")}>
            {munchLabel}
          </button>
        </div>

        <div className="ex-lab__moods" role="group" aria-label={label}>
          <button type="button" className="ex-mood" aria-pressed={mood === "original"} onClick={() => setMood("original")}>
            {originalLabel}
          </button>
          <button type="button" className="ex-mood" aria-pressed={mood === "scream"} onClick={() => setMood("scream")}>
            {screamLabel}
          </button>
          <button type="button" className="ex-mood" aria-pressed={mood === "rider"} onClick={() => setMood("rider")}>
            {riderLabel}
          </button>
        </div>
      </div>

      <div className="ex-lab__stage" ref={stageRef}>
        <canvas ref={canvasRef} className="ex-lab__canvas" aria-label={painting.alt} />
        <p className="ex-lab__hint" aria-hidden="true">
          {hint}
        </p>
      </div>

      <div className="ex-lab__controls">
        <div className="ex-lab__control">
          <div className="ex-lab__label">
            <label htmlFor="ex-warp">{warpLabel}</label>
            <output htmlFor="ex-warp">{warp}%</output>
          </div>
          <input
            id="ex-warp"
            type="range"
            min={0}
            max={100}
            step={5}
            value={warp}
            onChange={(e) => setWarp(Number(e.target.value))}
          />
          <div className="ex-lab__ends" aria-hidden="true">
            <span>{warpCalm}</span>
            <span>{warpIntense}</span>
          </div>
        </div>

        <div className="ex-lab__control">
          <div className="ex-lab__label">
            <label htmlFor="ex-woodcut">{woodcutLabel}</label>
            <output htmlFor="ex-woodcut">{woodcut}%</output>
          </div>
          <input
            id="ex-woodcut"
            type="range"
            min={0}
            max={100}
            step={5}
            value={woodcut}
            onChange={(e) => setWoodcut(Number(e.target.value))}
          />
        </div>
      </div>

      <p className="ex-lab__credit">{painting.credit}</p>
    </div>
  );
}
