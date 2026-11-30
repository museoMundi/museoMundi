"use client";

import { useEffect, useRef, useState } from "react";
import type { LabPainting } from "./CandleLab";

interface Props {
  picasso: LabPainting;
  violin: LabPainting;
  label: string;
  hint: string;
  facetLabel: string;
  facetOne: string;
  facetMany: string;
  grisailleLabel: string;
  collageLabel: string;
  picassoLabel: string;
  violinLabel: string;
}

/**
 * Los planos simultáneos (FacetLab): divide una obra cubista en facetas poligonales
 * desplazadas (simulando varios puntos de vista a la vez), permite llevar el color a
 * la grisalla del cubismo analítico y superponer líneas y planos de papier collé.
 */
export function FacetLab({
  picasso,
  violin,
  label,
  hint,
  facetLabel,
  facetOne,
  facetMany,
  grisailleLabel,
  collageLabel,
  picassoLabel,
  violinLabel,
}: Props) {
  const [work, setWork] = useState<"picasso" | "violin">("picasso");
  const [facets, setFacets] = useState(55);
  const [grisaille, setGrisaille] = useState(30);
  const [collage, setCollage] = useState(true);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgVersion, setImgVersion] = useState(0);

  const painting = work === "picasso" ? picasso : violin;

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

      ctx.fillStyle = "#e0d7c4";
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
        sy = (img.naturalHeight - sh) * 0.25;
      }

      const f = facets / 100;
      const g = grisaille / 100;
      const baseFilter = `saturate(${(1 - g * 0.78).toFixed(2)}) sepia(${(g * 0.32).toFixed(2)}) contrast(${(1 + f * 0.14).toFixed(2)})`;

      if (facets === 0) {
        ctx.filter = baseFilter;
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
        ctx.filter = "none";
      } else {
        // Divide en una retícula de planos inclinados con desplazamientos deterministas por faceta
        const cols = 3 + Math.round(f * 3);
        const rows = 3 + Math.round(f * 4);
        const cellW = w / cols;
        const cellH = h / rows;
        const srcCellW = sw / cols;
        const srcCellH = sh / rows;

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const seed = (r * 7 + c * 13) % 11;
            const shiftX = ((seed - 5) / 5) * f * srcCellW * 0.42;
            const shiftY = (((seed * 3) % 9 - 4) / 4) * f * srcCellH * 0.32;
            const skew = ((seed % 3) - 1) * f * cellW * 0.14;
            const shade = ((seed % 5) - 2) * f * 0.06;

            const x0 = c * cellW;
            const y0 = r * cellH;

            ctx.save();
            ctx.beginPath();
            ctx.moveTo(x0 + skew, y0);
            ctx.lineTo(x0 + cellW + skew * 0.5, y0);
            ctx.lineTo(x0 + cellW - skew, y0 + cellH);
            ctx.lineTo(x0 - skew * 0.5, y0 + cellH);
            ctx.closePath();
            ctx.clip();

            ctx.filter = `${baseFilter} brightness(${(1 + shade).toFixed(2)})`;
            const clampSx = Math.max(0, Math.min(img.naturalWidth - srcCellW, sx + c * srcCellW + shiftX));
            const clampSy = Math.max(0, Math.min(img.naturalHeight - srcCellH, sy + r * srcCellH + shiftY));
            ctx.drawImage(
              img,
              clampSx,
              clampSy,
              srcCellW,
              srcCellH,
              x0 - Math.abs(skew),
              y0,
              cellW + Math.abs(skew) * 2,
              cellH + 1,
            );
            ctx.filter = "none";

            // Arista fina de grafito en cada faceta
            ctx.strokeStyle = `rgba(31, 28, 24, ${(0.18 + f * 0.35).toFixed(2)})`;
            ctx.lineWidth = Math.max(1, dpr);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // Modo papier collé: líneas de construcción diagonales y un plano de papel periódico / ocre
      if (collage) {
        ctx.save();
        ctx.strokeStyle = "rgba(47, 75, 99, 0.52)";
        ctx.lineWidth = Math.max(1, 1.3 * dpr);
        ctx.beginPath();
        ctx.moveTo(w * 0.14, 0);
        ctx.lineTo(w * 0.72, h);
        ctx.moveTo(w * 0.86, 0);
        ctx.lineTo(w * 0.28, h);
        ctx.stroke();

        // Recorte sintético de papel ocre en esquina
        ctx.fillStyle = "rgba(154, 91, 44, 0.18)";
        ctx.beginPath();
        ctx.moveTo(w * 0.62, h * 0.08);
        ctx.lineTo(w * 0.92, h * 0.16);
        ctx.lineTo(w * 0.84, h * 0.44);
        ctx.lineTo(w * 0.56, h * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "rgba(31, 28, 24, 0.32)";
        ctx.stroke();
        ctx.restore();
      }
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [imgVersion, facets, grisaille, collage]);

  return (
    <div className="cb-lab" role="region" aria-label={label}>
      <div className="cb-lab__top">
        <div className="cb-lab__switch" role="group" aria-label={label}>
          <button type="button" className="cb-chip" aria-pressed={work === "picasso"} onClick={() => setWork("picasso")}>
            {picassoLabel}
          </button>
          <button type="button" className="cb-chip" aria-pressed={work === "violin"} onClick={() => setWork("violin")}>
            {violinLabel}
          </button>
        </div>

        <button type="button" className="cb-toggle" aria-pressed={collage} onClick={() => setCollage((v) => !v)}>
          {collageLabel}
        </button>
      </div>

      <div className="cb-lab__stage" ref={stageRef}>
        <canvas ref={canvasRef} className="cb-lab__canvas" aria-label={painting.alt} />
        <p className="cb-lab__hint" aria-hidden="true">
          {hint}
        </p>
      </div>

      <div className="cb-lab__controls">
        <div className="cb-lab__control">
          <div className="cb-lab__label">
            <label htmlFor="cb-facets">{facetLabel}</label>
            <output htmlFor="cb-facets">{facets}%</output>
          </div>
          <input
            id="cb-facets"
            type="range"
            min={0}
            max={100}
            step={5}
            value={facets}
            onChange={(e) => setFacets(Number(e.target.value))}
          />
          <div className="cb-lab__ends" aria-hidden="true">
            <span>{facetOne}</span>
            <span>{facetMany}</span>
          </div>
        </div>

        <div className="cb-lab__control">
          <div className="cb-lab__label">
            <label htmlFor="cb-grisaille">{grisailleLabel}</label>
            <output htmlFor="cb-grisaille">{grisaille}%</output>
          </div>
          <input
            id="cb-grisaille"
            type="range"
            min={0}
            max={100}
            step={5}
            value={grisaille}
            onChange={(e) => setGrisaille(Number(e.target.value))}
          />
        </div>
      </div>

      <p className="cb-lab__credit">{painting.credit}</p>
    </div>
  );
}
