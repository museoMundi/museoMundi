"use client";

import { useState, type CSSProperties } from "react";
import type { LabPainting } from "./CandleLab";

/**
 * El canon: Menna recortado de su pintura, con cuatro partes que se señalan (cada una en su vista más clara)
 * y la cuadrícula de 18 cuadros entre la planta del pie y el nacimiento del pelo, medida sobre la obra.
 * Coordenadas en % del ancho y del alto de la pintura completa.
 */

type Part = { id: string; name: string; text: string; shape: { cx: number; cy: number; rx: number; ry: number } };

/** Recorte de la pintura que se ve en el laboratorio. */
const CROP = { x: 5, y: 12, w: 43, h: 72 };
/** Cuadrícula medida sobre Menna: planta del pie y nacimiento del pelo, y dónde empieza en horizontal. */
const GRID = { soles: 77.5, hairline: 22, x0: 14.3, cols: 15 };

export function CanonLab({
  painting,
  label,
  gridLabel,
  partsLabel,
  parts,
  gridText,
}: {
  painting: LabPainting;
  label: string;
  gridLabel: string;
  partsLabel: string;
  parts: Part[];
  gridText: string;
}) {
  const [active, setActive] = useState<string | null>(parts[0].id);
  const [grid, setGrid] = useState(false);
  const part = parts.find((p) => p.id === active);

  // Un cuadro mide lo mismo en vertical y en horizontal: se pasa de % del alto a % del ancho con la proporción.
  const sq = (GRID.soles - GRID.hairline) / 18;
  const sqX = sq / painting.ratio;
  const rows = Array.from({ length: 19 }, (_, i) => GRID.soles - i * sq);
  const cols = Array.from({ length: GRID.cols + 1 }, (_, i) => GRID.x0 + i * sqX);
  const marks: Record<number, string> = { 0: "0", 6: "6", 16: "16", 18: "18" };

  const stageStyle = {
    aspectRatio: String((CROP.w * painting.ratio) / CROP.h),
    "--media": painting.color,
  } as CSSProperties;
  const imgStyle: CSSProperties = {
    position: "absolute",
    width: `${(100 / CROP.w) * 100}%`,
    height: `${(100 / CROP.h) * 100}%`,
    left: `${(-CROP.x / CROP.w) * 100}%`,
    top: `${(-CROP.y / CROP.h) * 100}%`,
    maxWidth: "none",
  };

  return (
    <>
      <div className="mm-lab__stage cn-stage" style={stageStyle} role="img" aria-label={`${label}. ${painting.alt}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
        <img src={painting.src} srcSet={painting.srcSet} sizes="(min-width: 1024px) 110vw, 220vw" alt="" style={imgStyle} decoding="async" loading="lazy" />
        <svg className="cn-over" viewBox={`${CROP.x} ${CROP.y} ${CROP.w} ${CROP.h}`} preserveAspectRatio="none" aria-hidden="true">
          <g className={`cn-grid${grid ? " is-on" : ""}`}>
            {rows.map((y, i) => (
              <line key={`r${i}`} x1={cols[0]} x2={cols[cols.length - 1]} y1={y} y2={y} className={marks[i] ? "is-key" : undefined} />
            ))}
            {cols.map((x, i) => (
              <line key={`c${i}`} x1={x} x2={x} y1={rows[18]} y2={rows[0]} />
            ))}
          </g>
          {parts.map((p) => (
            <ellipse key={p.id} className={`cn-part${active === p.id ? " is-on" : ""}`} cx={p.shape.cx} cy={p.shape.cy} rx={p.shape.rx} ry={p.shape.ry} />
          ))}
        </svg>
        {/* Números de la cuadrícula, en HTML para que no se deformen con el escalado del SVG */}
        <div className={`cn-marks${grid ? " is-on" : ""}`} aria-hidden="true">
          {Object.entries(marks).map(([i, t]) => (
            <span key={i} style={{ top: `${((rows[Number(i)] - CROP.y) / CROP.h) * 100}%`, left: `${((cols[cols.length - 1] - CROP.x) / CROP.w) * 100}%` }}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="mm-lab__foot cn-foot">
        <div className="cn-parts" role="radiogroup" aria-label={partsLabel}>
          {parts.map((p) => (
            <button key={p.id} type="button" role="radio" aria-checked={active === p.id} className="cn-chip" onClick={() => setActive(p.id)}>
              {p.name}
            </button>
          ))}
        </div>
        <label className="cn-toggle">
          <input type="checkbox" checked={grid} onChange={(e) => setGrid(e.target.checked)} />
          {gridLabel}
        </label>
        <p className="mm-lab__hint cn-text" aria-live="polite">
          {grid ? gridText : part?.text}
        </p>
      </div>
      <p className="mm-credit cl-credit">{painting.credit}</p>
    </>
  );
}
