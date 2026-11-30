"use client";

import { useEffect, useRef, useState } from "react";
import type { LabPainting } from "./CandleLab";

interface Props {
  fuji: LabPainting;
  wave: LabPainting;
  label: string;
  hint: string;
  sumiLabel: string;
  blueLabel: string;
  warmLabel: string;
  kentoLabel: string;
  bokashiLabel: string;
  fujiLabel: string;
  waveLabel: string;
  resetLabel: string;
}

/**
 * Laboratorio de xilografía japonesa (Ukiyo-e): separa en tiempo real las planchas
 * de contorno sumi, azul de Prusia (bero-ai) y ocres/bermellones sobre papel washi,
 * permitiendo desplazar el registro kentō y frotar el degradado bokashi.
 */
export function WoodblockLab({
  fuji,
  wave,
  label,
  hint,
  sumiLabel,
  blueLabel,
  warmLabel,
  kentoLabel,
  bokashiLabel,
  fujiLabel,
  waveLabel,
  resetLabel,
}: Props) {
  const [activeWork, setActiveWork] = useState<"fuji" | "wave">("fuji");
  const [sumiOn, setSumiOn] = useState(true);
  const [blueOn, setBlueOn] = useState(true);
  const [warmOn, setWarmOn] = useState(true);
  const [kento, setKento] = useState(0);
  const [bokashi, setBokashi] = useState(25);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgVersion, setImgVersion] = useState(0);

  const painting = activeWork === "fuji" ? fuji : wave;

  // Carga la imagen actual con CORS anónimo para lectura de píxeles en Canvas2D.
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

  // Renderiza la composición de planchas sobre el canvas cada vez que cambia un control o el tamaño.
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

      // 1. Papel washi de fondo.
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#f4efe2";
      ctx.fillRect(0, 0, w, h);

      // Área de la estampa con margen de taller para ver las marcas kentō.
      const pad = Math.round(Math.min(w, h) * 0.055);
      const availW = Math.max(1, w - pad * 2);
      const availH = Math.max(1, h - pad * 2);
      const ir = img.naturalWidth / img.naturalHeight;
      const ar = availW / availH;
      let drawW = availW;
      let drawH = availH;
      if (ir > ar) {
        drawH = Math.max(1, Math.round(availW / ir));
      } else {
        drawW = Math.max(1, Math.round(availH * ir));
      }
      const ox = Math.round((w - drawW) / 2);
      const oy = Math.round((h - drawH) / 2);

      // 2. Muestreo en offscreen a resolución moderada para separar planchas con fluidez.
      const sampleScale = Math.min(1, 560 / Math.max(drawW, drawH));
      const sw = Math.max(1, Math.round(drawW * sampleScale));
      const sh = Math.max(1, Math.round(drawH * sampleScale));

      const srcCanvas = document.createElement("canvas");
      srcCanvas.width = sw;
      srcCanvas.height = sh;
      const sctx = srcCanvas.getContext("2d", { willReadFrequently: true });
      if (!sctx) return;
      sctx.drawImage(img, 0, 0, sw, sh);
      const srcData = sctx.getImageData(0, 0, sw, sh).data;

      const makeLayer = (filter: (r: number, g: number, b: number, luma: number) => number) => {
        const lc = document.createElement("canvas");
        lc.width = sw;
        lc.height = sh;
        const lctx = lc.getContext("2d");
        if (!lctx) return lc;
        const out = lctx.createImageData(sw, sh);
        const dst = out.data;
        for (let i = 0; i < srcData.length; i += 4) {
          const r = srcData[i];
          const g = srcData[i + 1];
          const b = srcData[i + 2];
          const luma = 0.299 * r + 0.587 * g + 0.114 * b;
          const alpha = filter(r, g, b, luma);
          if (alpha > 0) {
            dst[i] = r;
            dst[i + 1] = g;
            dst[i + 2] = b;
            dst[i + 3] = Math.min(255, Math.round(alpha * 255));
          }
        }
        lctx.putImageData(out, 0, 0);
        return lc;
      };

      const shift = kento * dpr;

      // Plancha 1: Ocres, bermellones y verdes cálidos.
      if (warmOn) {
        const warmLayer = makeLayer((r, g, b, luma) => {
          if (luma > 228) return 0;
          const warmth = (r - b) / 255;
          const greenness = (g - b) / 255;
          if (warmth > 0.04 || greenness > 0.07) {
            return Math.min(1, 0.45 + Math.max(warmth, greenness) * 2.4);
          }
          return 0;
        });
        ctx.save();
        ctx.globalCompositeOperation = "multiply";
        ctx.drawImage(warmLayer, ox - shift, oy + shift * 0.55, drawW, drawH);
        ctx.restore();
      }

      // Plancha 2: Azul de Prusia (bero-ai) y tonos fríos.
      if (blueOn) {
        const blueLayer = makeLayer((r, g, b, luma) => {
          if (luma > 232) return 0;
          const coolness = (b - r) / 255;
          if (coolness > -0.02 && b > 55 && luma < 224) {
            return Math.min(1, 0.38 + Math.max(0, coolness + 0.05) * 3.1);
          }
          return 0;
        });
        ctx.save();
        ctx.globalCompositeOperation = "multiply";
        ctx.drawImage(blueLayer, ox + shift, oy - shift * 0.6, drawW, drawH);
        ctx.restore();
      }

      // Plancha 3: Contorno maestro en tinta sumi (anclado en 0,0).
      if (sumiOn) {
        const sumiLayer = makeLayer((_r, _g, _b, luma) => {
          if (luma > 122) return 0;
          return Math.min(1, (122 - luma) / 76);
        });
        ctx.save();
        ctx.globalCompositeOperation = "multiply";
        ctx.drawImage(sumiLayer, ox, oy, drawW, drawH);
        ctx.restore();
      }

      // 3. Degradado bokashi frotado a mano desde el borde superior.
      if (bokashi > 0) {
        ctx.save();
        ctx.globalCompositeOperation = "multiply";
        const grad = ctx.createLinearGradient(0, oy, 0, oy + drawH * 0.46);
        const alpha = (bokashi / 100) * 0.62;
        grad.addColorStop(0, `rgba(22, 46, 78, ${alpha})`);
        grad.addColorStop(0.55, `rgba(27, 70, 112, ${alpha * 0.35})`);
        grad.addColorStop(1, "rgba(27, 70, 112, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(ox, oy, drawW, drawH * 0.46);
        ctx.restore();
      }

      // 4. Marco fino de la hoja y muescas kentō en rojo bermellón (esquina inferior derecha y borde izquierdo).
      ctx.save();
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = "rgba(109, 102, 88, 0.35)";
      ctx.lineWidth = Math.max(1, dpr);
      ctx.strokeRect(ox + 0.5, oy + 0.5, drawW - 1, drawH - 1);

      const markLen = Math.round(12 * dpr);
      const markGap = Math.round(6 * dpr);
      ctx.strokeStyle = "#b83a28";
      ctx.lineWidth = Math.max(1.5, 1.8 * dpr);
      // Muesca en L (kagi-kentō) inferior derecha
      ctx.beginPath();
      ctx.moveTo(ox + drawW + markGap, oy + drawH - markLen);
      ctx.lineTo(ox + drawW + markGap, oy + drawH + markGap);
      ctx.lineTo(ox + drawW - markLen, oy + drawH + markGap);
      // Muesca recta (hikitsuke-kentō) inferior izquierda
      ctx.moveTo(ox + Math.round(drawW * 0.14), oy + drawH + markGap);
      ctx.lineTo(ox + Math.round(drawW * 0.14) + markLen * 1.4, oy + drawH + markGap);
      ctx.stroke();
      ctx.restore();
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [imgVersion, sumiOn, blueOn, warmOn, kento, bokashi]);

  const activeCount = Number(sumiOn) + Number(blueOn) + Number(warmOn);

  return (
    <div className="uk-lab" role="region" aria-label={label}>
      <div className="uk-lab__top">
        <div className="uk-lab__switch" role="group" aria-label={label}>
          <button
            type="button"
            className="uk-chip"
            aria-pressed={activeWork === "fuji"}
            onClick={() => setActiveWork("fuji")}
          >
            {fujiLabel}
          </button>
          <button
            type="button"
            className="uk-chip"
            aria-pressed={activeWork === "wave"}
            onClick={() => setActiveWork("wave")}
          >
            {waveLabel}
          </button>
        </div>
        <button
          type="button"
          className="uk-reset"
          onClick={() => {
            setSumiOn(true);
            setBlueOn(true);
            setWarmOn(true);
            setKento(0);
            setBokashi(25);
          }}
        >
          {resetLabel}
        </button>
      </div>

      <div className="uk-lab__stage" ref={stageRef}>
        <canvas ref={canvasRef} className="uk-lab__canvas" aria-label={painting.alt} />
        <p className="uk-lab__hint" aria-hidden="true">
          {hint}
        </p>
      </div>

      <div className="uk-lab__blocks" role="group" aria-label={label}>
        <button
          type="button"
          className="uk-block-btn"
          data-tone="sumi"
          aria-pressed={sumiOn}
          onClick={() => setSumiOn((v) => !v)}
        >
          <span className="uk-block-btn__swatch" aria-hidden="true" />
          <span>{sumiLabel}</span>
        </button>
        <button
          type="button"
          className="uk-block-btn"
          data-tone="blue"
          aria-pressed={blueOn}
          onClick={() => setBlueOn((v) => !v)}
        >
          <span className="uk-block-btn__swatch" aria-hidden="true" />
          <span>{blueLabel}</span>
        </button>
        <button
          type="button"
          className="uk-block-btn"
          data-tone="warm"
          aria-pressed={warmOn}
          onClick={() => setWarmOn((v) => !v)}
        >
          <span className="uk-block-btn__swatch" aria-hidden="true" />
          <span>{warmLabel}</span>
        </button>
      </div>

      <div className="uk-lab__controls">
        <div className="uk-lab__control">
          <div className="uk-lab__label">
            <label htmlFor="uk-kento">{kentoLabel}</label>
            <output htmlFor="uk-kento">{kento} px</output>
          </div>
          <input
            id="uk-kento"
            type="range"
            min={0}
            max={12}
            step={1}
            value={kento}
            onChange={(e) => setKento(Number(e.target.value))}
          />
        </div>

        <div className="uk-lab__control">
          <div className="uk-lab__label">
            <label htmlFor="uk-bokashi">{bokashiLabel}</label>
            <output htmlFor="uk-bokashi">{bokashi}%</output>
          </div>
          <input
            id="uk-bokashi"
            type="range"
            min={0}
            max={100}
            step={5}
            value={bokashi}
            onChange={(e) => setBokashi(Number(e.target.value))}
          />
        </div>
      </div>

      <p className="uk-lab__status" aria-live="polite">
        {painting.credit} · {activeCount}/3
      </p>
    </div>
  );
}
