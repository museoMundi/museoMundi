"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

/**
 * Líneas de fuga: una habitación construida como enseñaba Alberti (1435). El marco del cuadro es la boca de la
 * habitación; la pared del fondo es ese mismo rectángulo, más lejos. Todo se calcula desde el punto de fuga,
 * que se arrastra (o se mueve con las flechas). La profundidad cambia cuánto se aleja la pared del fondo.
 */

const W = 1000;
const H = 625;
const COLS = 8; // baldosas a lo ancho
const VIEW = 1.6; // distancia del ojo al cuadro, en anchos de habitación

type Pt = [number, number];

export function PerspectiveLab({
  label,
  hint,
  depthLabel,
  linesLabel,
  pointLabel,
  horizonLabel,
}: {
  label: string;
  hint: string;
  depthLabel: string;
  linesLabel: string;
  pointLabel: string;
  horizonLabel: string;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const [vp, setVp] = useState<Pt>([W * 0.5, H * 0.46]);
  const [depth, setDepth] = useState(1.4);
  const [lines, setLines] = useState(true);
  const drag = useRef(false);

  const clamp = (p: Pt): Pt => [Math.min(W * 0.9, Math.max(W * 0.1, p[0])), Math.min(H * 0.86, Math.max(H * 0.12, p[1]))];

  const toSvg = (e: PointerEvent): Pt => {
    const r = svg.current!.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H];
  };

  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    drag.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setVp(clamp(toSvg(e)));
  };
  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    if (drag.current) setVp(clamp(toSvg(e)));
  };
  const onUp = () => {
    drag.current = false;
  };
  const onKey = (e: KeyboardEvent) => {
    const s = e.shiftKey ? 40 : 12;
    const d: Record<string, Pt> = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] };
    const m = d[e.key];
    if (!m) return;
    e.preventDefault();
    setVp((p) => clamp([p[0] + m[0], p[1] + m[1]]));
  };

  // Proyección: un punto del marco (x, y) a la profundidad z se acerca al punto de fuga en la proporción s.
  const [vx, vy] = vp;
  const scale = (z: number) => VIEW / (VIEW + z);
  const at = (x: number, y: number, z: number): Pt => {
    const s = scale(z);
    return [vx + (x - vx) * s, vy + (y - vy) * s];
  };
  const pts = (list: Pt[]) => list.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");

  const back = { tl: at(0, 0, depth), tr: at(W, 0, depth), br: at(W, H, depth), bl: at(0, H, depth) };
  // Baldosas cuadradas: tan hondas como anchas (la profundidad se mide en anchos de habitación).
  const rows = Math.max(3, Math.round(depth * COLS));

  const tiles: { p: string; dark: boolean }[] = [];
  for (let r = 0; r < rows; r++) {
    const z0 = (depth * r) / rows;
    const z1 = (depth * (r + 1)) / rows;
    for (let c = 0; c < COLS; c++) {
      const x0 = (W * c) / COLS;
      const x1 = (W * (c + 1)) / COLS;
      tiles.push({ p: pts([at(x0, H, z0), at(x1, H, z0), at(x1, H, z1), at(x0, H, z1)]), dark: (r + c) % 2 === 1 });
    }
  }
  // Las columnas de la pared del fondo: arcos de medio punto, para que la habitación sea del Renacimiento.
  const bw = back.tr[0] - back.tl[0];
  const bh = back.bl[1] - back.tl[1];
  const arches = [0.2, 0.5, 0.8].map((f) => {
    const cx = back.tl[0] + bw * f;
    const r = bw * 0.1;
    const base = back.bl[1];
    const spring = back.tl[1] + bh * 0.42;
    return `M ${(cx - r).toFixed(1)} ${base.toFixed(1)} L ${(cx - r).toFixed(1)} ${spring.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(cx + r).toFixed(1)} ${spring.toFixed(1)} L ${(cx + r).toFixed(1)} ${base.toFixed(1)} Z`;
  });
  const rays: Pt[] = [];
  for (let c = 0; c <= COLS; c++) rays.push([(W * c) / COLS, H]);
  rays.push([0, 0], [W, 0], [0, H * 0.5], [W, H * 0.5]);

  return (
    <>
      <div className="mm-lab__stage pv-stage">
        <svg
          ref={svg}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={label}
          tabIndex={0}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onKeyDown={onKey}
        >
          {/* Paredes, techo y fondo */}
          <polygon className="pv-ceil" points={pts([[0, 0], [W, 0], back.tr, back.tl])} />
          <polygon className="pv-wall" points={pts([[0, 0], back.tl, back.bl, [0, H]])} />
          <polygon className="pv-wall pv-wall--r" points={pts([[W, 0], [W, H], back.br, back.tr])} />
          <polygon className="pv-back" points={pts([back.tl, back.tr, back.br, back.bl])} />
          {arches.map((d, i) => (
            <path key={i} className="pv-arch" d={d} />
          ))}
          {/* El suelo: la cuadrícula de Alberti */}
          {tiles.map((t, i) => (
            <polygon key={i} className={t.dark ? "pv-tile pv-tile--d" : "pv-tile"} points={t.p} />
          ))}
          {/* Líneas de fuga y horizonte */}
          {lines && (
            <g className="pv-lines" aria-hidden="true">
              <line className="pv-horizon" x1={0} y1={vy} x2={W} y2={vy} />
              {rays.map(([x, y], i) => (
                <line key={i} x1={x} y1={y} x2={vx} y2={vy} />
              ))}
              <text className="pv-label" x={14} y={vy - 10}>
                {horizonLabel}
              </text>
            </g>
          )}
          <g className="pv-vp" transform={`translate(${vx.toFixed(1)} ${vy.toFixed(1)})`}>
            <circle r={22} className="pv-vp__halo" />
            <circle r={7} className="pv-vp__dot" />
            <text className="pv-label" x={vx > W * 0.75 ? -16 : 16} y={30} textAnchor={vx > W * 0.75 ? "end" : "start"}>
              {pointLabel}
            </text>
          </g>
        </svg>
      </div>
      <div className="mm-lab__foot">
        <p className="mm-lab__hint">{hint}</p>
        <div className="mm-lab__controls pv-controls">
          <label className="mm-range">
            {depthLabel}
            <input type="range" min={0.6} max={3} step={0.1} value={depth} onChange={(e) => setDepth(Number(e.target.value))} />
          </label>
          <label className="pv-check">
            <input type="checkbox" checked={lines} onChange={(e) => setLines(e.target.checked)} />
            {linesLabel}
          </label>
        </div>
      </div>
    </>
  );
}
