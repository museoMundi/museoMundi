"use client";

import { useState, type KeyboardEvent, type MouseEvent } from "react";

/**
 * La retícula: una tela al estilo de Mondrian. Cada rectángulo se divide (en vertical u horizontal, por su lado más
 * largo y por donde lo tocas) o se pinta con un primario, blanco o negro. Debajo, una balanza muestra hacia dónde
 * pesa el color: Mondrian buscaba equilibrio sin simetría.
 */

type Color = "white" | "red" | "yellow" | "blue" | "black";
type Cell = { x: number; y: number; w: number; h: number; c: Color };
type Tool = "split" | Color;

const FILL: Record<Color, string> = { white: "#f7f5ef", red: "#d0281b", yellow: "#f2c00f", blue: "#1c4fa0", black: "#111111" };
/** Peso visual de cada color: el negro y el azul pesan más que el amarillo. */
const WEIGHT: Record<Color, number> = { white: 0, red: 1, yellow: 0.55, blue: 1.2, black: 1.6 };
const S = 1000;
const LINE = 16;
const MIN = 0.07;

const START: Cell[] = [
  { x: 0, y: 0, w: 0.3, h: 0.62, c: "white" },
  { x: 0.3, y: 0, w: 0.7, h: 0.62, c: "white" },
  { x: 0, y: 0.62, w: 0.3, h: 0.38, c: "white" },
  { x: 0.3, y: 0.62, w: 0.52, h: 0.38, c: "white" },
  { x: 0.82, y: 0.62, w: 0.18, h: 0.38, c: "red" },
];

const snap = (n: number) => Math.round(n * 24) / 24;

export function GridLab({
  label,
  hint,
  toolsLabel,
  splitLabel,
  colorLabels,
  resetLabel,
  cellLabel,
}: {
  label: string;
  hint: string;
  toolsLabel: string;
  splitLabel: string;
  colorLabels: Record<Color, string>;
  resetLabel: string;
  cellLabel: string;
}) {
  const [cells, setCells] = useState<Cell[]>(START);
  const [tool, setTool] = useState<Tool>("split");

  const apply = (i: number, fx: number, fy: number) => {
    setCells((list) => {
      const cell = list[i];
      if (tool !== "split") return list.map((c, k) => (k === i ? { ...c, c: tool } : c));
      const vertical = cell.w >= cell.h; // se corta el lado más largo
      if (vertical) {
        const cut = snap(cell.x + cell.w * fx) - cell.x;
        if (cut < MIN || cell.w - cut < MIN) return list;
        return [...list.slice(0, i), { ...cell, w: cut }, { ...cell, x: cell.x + cut, w: cell.w - cut, c: "white" }, ...list.slice(i + 1)];
      }
      const cut = snap(cell.y + cell.h * fy) - cell.y;
      if (cut < MIN || cell.h - cut < MIN) return list;
      return [...list.slice(0, i), { ...cell, h: cut }, { ...cell, y: cell.y + cut, h: cell.h - cut, c: "white" }, ...list.slice(i + 1)];
    });
  };

  const onClick = (i: number) => (e: MouseEvent<SVGRectElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    apply(i, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  };
  const onKey = (i: number) => (e: KeyboardEvent<SVGRectElement>) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    apply(i, 0.5, 0.5);
  };

  // La balanza: centro de masas horizontal del color.
  let mass = 0;
  let moment = 0;
  for (const c of cells) {
    const m = WEIGHT[c.c] * c.w * c.h;
    mass += m;
    moment += m * (c.x + c.w / 2);
  }
  const center = mass > 0 ? moment / mass : 0.5;
  const tilt = Math.max(-14, Math.min(14, (center - 0.5) * 60));

  const tools: Tool[] = ["split", "red", "yellow", "blue", "white", "black"];

  return (
    <>
      <div className="mm-lab__stage gl-stage">
        <svg viewBox={`${-LINE / 2} ${-LINE / 2} ${S + LINE} ${S + LINE}`} role="group" aria-label={label}>
          {cells.map((c, i) => (
            <rect
              key={`${c.x}-${c.y}-${c.w}-${c.h}`}
              className="gl-cell"
              x={c.x * S}
              y={c.y * S}
              width={c.w * S}
              height={c.h * S}
              fill={FILL[c.c]}
              stroke="#111"
              strokeWidth={LINE}
              tabIndex={0}
              role="button"
              aria-label={`${cellLabel} ${i + 1}: ${colorLabels[c.c]}`}
              onClick={onClick(i)}
              onKeyDown={onKey(i)}
              data-tool={tool}
            />
          ))}
        </svg>
      </div>
      <div className="gl-balance" aria-hidden="true">
        <svg viewBox="0 0 300 70">
          <polygon points="150,30 138,62 162,62" fill="#111" />
          <g style={{ transform: `rotate(${tilt}deg)`, transformOrigin: "150px 30px" }} className="gl-beam">
            <rect x={20} y={27} width={260} height={6} fill="#111" />
            <rect x={20} y={8} width={34} height={19} fill="#111" />
            <rect x={246} y={8} width={34} height={19} fill="#111" />
          </g>
        </svg>
      </div>
      <div className="mm-lab__foot">
        <p className="mm-lab__hint">{hint}</p>
        <div className="mm-lab__controls gl-controls">
          <div className="gl-tools" role="radiogroup" aria-label={toolsLabel}>
            {tools.map((t) => (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={tool === t}
                className={`gl-tool gl-tool--${t}`}
                onClick={() => setTool(t)}
              >
                {t === "split" ? splitLabel : colorLabels[t]}
              </button>
            ))}
          </div>
          <button type="button" className="mm-btn mm-btn--text gl-reset" onClick={() => setCells(START)}>
            {resetLabel}
          </button>
        </div>
      </div>
    </>
  );
}
