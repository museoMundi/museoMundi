"use client";

import { useEffect, useRef, useState } from "react";

type Symmetry = 8 | 10 | 12;
type Pt = [number, number];

const W = 800;
const H = 500;
const CX = W / 2;
const CY = H / 2;
const R = 172;

const fmt = (pts: Pt[]) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

/** Construye una estrella islámica de N puntas y sus pétalos alrededor de (cx, cy) con radio r. */
function buildRosette(cx: number, cy: number, r: number, n: Symmetry) {
  const half = n / 2;
  const stepAngle = (Math.PI * 2) / n;
  const startAngle = -Math.PI / 2;

  // Vértices sobre la circunferencia principal.
  const outerPts: Pt[] = Array.from({ length: n }, (_, i) => {
    const a = startAngle + i * stepAngle;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });

  // Dos polígonos regulares de N/2 lados girados entre sí (construcción clásica con compás y regla).
  const polyA: Pt[] = Array.from({ length: half }, (_, i) => outerPts[i * 2]);
  const polyB: Pt[] = Array.from({ length: half }, (_, i) => outerPts[i * 2 + 1]);

  // Radio interior de la estrella: intersección exacta de los lados de los polígonos entrelazados.
  const k = n === 8 ? 1 : n === 10 ? 1.38 : 1.5;
  const innerR = r * (Math.cos((Math.PI * k) / n) / Math.cos((Math.PI * (k - 0.5)) / n)) * (n === 8 ? 0.54 : n === 10 ? 0.48 : 0.46);
  const midR = r * (n === 8 ? 0.78 : n === 10 ? 0.74 : 0.72);

  // Polígono de la estrella central (2N vértices alternando punta exterior y valle interior).
  const starPts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const aTip = startAngle + i * stepAngle;
    const aVal = aTip + stepAngle / 2;
    starPts.push([cx + midR * Math.cos(aTip), cy + midR * Math.sin(aTip)]);
    starPts.push([cx + innerR * Math.cos(aVal), cy + innerR * Math.sin(aVal)]);
  }

  // Polígono del núcleo interior.
  const corePts: Pt[] = Array.from({ length: n }, (_, i) => {
    const a = startAngle + i * stepAngle + stepAngle / 2;
    return [cx + innerR * 0.72 * Math.cos(a), cy + innerR * 0.72 * Math.sin(a)];
  });

  // Pétalos (cometas) entre cada dos puntas de la estrella y la circunferencia exterior.
  const petals: Pt[][] = Array.from({ length: n }, (_, i) => {
    const a0 = startAngle + i * stepAngle;
    const aMid = a0 + stepAngle / 2;
    const a1 = a0 + stepAngle;
    return [
      [cx + innerR * Math.cos(aMid), cy + innerR * Math.sin(aMid)],
      [cx + midR * Math.cos(a0), cy + midR * Math.sin(a0)],
      [cx + r * Math.cos(aMid), cy + r * Math.sin(aMid)],
      [cx + midR * Math.cos(a1), cy + midR * Math.sin(a1)],
    ];
  });

  return { outerPts, polyA, polyB, starPts, corePts, petals };
}

/** Centros de la teselación para el paso 5 (mosaico infinito). */
function mosaicCenters(n: Symmetry): { centers: Pt[]; tileR: number } {
  if (n === 12) {
    // Red hexagonal: las estrellas de 12 puntas encajan en panal.
    const tileR = 96;
    const dx = tileR * Math.sqrt(3);
    const dy = tileR * 1.5;
    const centers: Pt[] = [];
    for (let row = -2; row <= 2; row++) {
      for (let col = -3; col <= 3; col++) {
        const x = CX + col * dx + (Math.abs(row) % 2 === 1 ? dx / 2 : 0);
        const y = CY + row * dy;
        if (x > -tileR && x < W + tileR && y > -tileR && y < H + tileR) centers.push([x, y]);
      }
    }
    return { centers, tileR };
  }
  if (n === 10) {
    // Red decagonal alterna.
    const tileR = 94;
    const dx = tileR * 1.92;
    const dy = tileR * 1.66;
    const centers: Pt[] = [];
    for (let row = -2; row <= 2; row++) {
      for (let col = -3; col <= 3; col++) {
        const x = CX + col * dx + (Math.abs(row) % 2 === 1 ? dx / 2 : 0);
        const y = CY + row * dy;
        if (x > -tileR && x < W + tileR && y > -tileR && y < H + tileR) centers.push([x, y]);
      }
    }
    return { centers, tileR };
  }
  // N = 8: red cuadrada clásica de estrella y cruz (Kashan / Isfahán).
  const tileR = 96;
  const step = tileR * 1.84;
  const centers: Pt[] = [];
  for (let row = -2; row <= 2; row++) {
    for (let col = -3; col <= 3; col++) {
      const x = CX + col * step;
      const y = CY + row * step;
      if (x > -tileR && x < W + tileR && y > -tileR && y < H + tileR) centers.push([x, y]);
    }
  }
  return { centers, tileR };
}

/**
 * Laboratorio de Arte islámico: construir una estrella geométrica paso a paso solo con compás y regla
 * (sin transportador ni medidas) y repetirla en un mosaico infinito.
 */
export function GeometryStarLab({
  label,
  hint,
  stepLabels,
  stepNotes,
  symmetryLabel,
  pointsUnit,
  showGuidesLabel,
  prevLabel,
  nextLabel,
}: {
  label: string;
  hint: string;
  stepLabels: string[];
  stepNotes: string[];
  symmetryLabel: string;
  pointsUnit: string;
  showGuidesLabel: string;
  prevLabel: string;
  nextLabel: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0); // 0..4
  const [sym, setSym] = useState<Symmetry>(8);
  const [showGuides, setShowGuides] = useState(true);
  const touched = useRef(false);

  const pickStep = (next: number) => {
    touched.current = true;
    setStep(Math.max(0, Math.min(4, next)));
  };

  const pickSym = (n: Symmetry) => {
    touched.current = true;
    setSym(n);
  };

  // Demostración al entrar en pantalla: avanza del paso 1 al 5 una vez (si el visitante no lo ha tocado).
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (reduced) {
          setStep(4);
          return;
        }
        [1, 2, 3, 4].forEach((s, idx) => {
          const id = window.setTimeout(() => {
            if (!touched.current) setStep(s);
          }, 850 * (idx + 1));
          timers.push(id);
        });
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach((id) => clearTimeout(id));
    };
  }, []);

  const main = buildRosette(CX, CY, R, sym);
  const { centers, tileR } = mosaicCenters(sym);
  const guidesVisible = step < 4 || showGuides;
  const activeR = step === 4 ? tileR : R;
  const activeGuide = step === 4 ? buildRosette(CX, CY, tileR, sym) : main;

  return (
    <>
      <div ref={stageRef} className="mm-lab__stage gm-stage" role="group" aria-label={label}>
        <div
          className="gm-canvas-wrap"
          tabIndex={0}
          role="img"
          aria-label={`${label}. ${stepLabels[step]}: ${stepNotes[step]}`}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowUp") {
              pickStep(step + 1);
              e.preventDefault();
            } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
              pickStep(step - 1);
              e.preventDefault();
            } else if (e.key === "Home") {
              pickStep(0);
              e.preventDefault();
            } else if (e.key === "End") {
              pickStep(4);
              e.preventDefault();
            }
          }}
        >
          <svg viewBox={`0 0 ${W} ${H}`} className="gm-svg">
            {/* Paso 5: el mosaico infinito repetido */}
            {step === 4 && (
              <g>
                {centers.map(([mx, my], idx) => {
                  const tile = buildRosette(mx, my, tileR, sym);
                  return (
                    <g key={idx}>
                      <polygon points={fmt(tile.outerPts)} className="gm-tile-bg" />
                      {tile.petals.map((p, pi) => (
                        <polygon key={pi} points={fmt(p)} className="gm-tile-petal" />
                      ))}
                      <polygon points={fmt(tile.starPts)} className="gm-tile-star" />
                      <polygon points={fmt(tile.corePts)} className="gm-tile-core" />
                    </g>
                  );
                })}
              </g>
            )}

            {/* Paso 4 (en solitario, antes de teselar): la estrella y sus pétalos con relleno esmaltado */}
            {step === 3 && (
              <g>
                {main.petals.map((p, i) => (
                  <polygon key={i} points={fmt(p)} className="gm-tile-petal" />
                ))}
                <polygon points={fmt(main.starPts)} className="gm-tile-star" />
                <polygon points={fmt(main.corePts)} className="gm-tile-core" />
                <polygon points={fmt(main.starPts)} className="gm-star-line" />
              </g>
            )}

            {/* Andamio geométrico de compás y regla (visible en pasos 1–4, y opcional sobre el mosaico) */}
            {guidesVisible && (
              <g opacity={step === 4 ? 0.72 : 1}>
                {/* Paso 1: círculo base trazado con compás */}
                <circle cx={CX} cy={CY} r={activeR} className="gm-guide gm-guide--circle" />
                <circle cx={CX} cy={CY} r={3.5} className="gm-center-dot" />

                {/* Paso 2: diámetros y marcas de compás que dividen el círculo en N partes iguales */}
                {step >= 1 && (
                  <g>
                    {activeGuide.outerPts.slice(0, sym / 2).map((p, i) => {
                      const opp = activeGuide.outerPts[i + sym / 2];
                      return <line key={i} x1={p[0]} y1={p[1]} x2={opp[0]} y2={opp[1]} className="gm-guide" />;
                    })}
                    {/* Círculo auxiliar interior trazado con la misma abertura de compás */}
                    <circle cx={CX} cy={CY} r={activeR * 0.5} className="gm-guide" />
                    {activeGuide.outerPts.map(([px, py], i) => (
                      <circle key={i} cx={px} cy={py} r={3} className="gm-center-dot" />
                    ))}
                  </g>
                )}

                {/* Paso 3: polígonos girados trazados con la regla uniendo los cortes */}
                {step >= 2 && (
                  <g>
                    <polygon points={fmt(activeGuide.polyA)} className="gm-poly" />
                    <polygon points={fmt(activeGuide.polyB)} className="gm-poly" />
                    <polygon points={fmt(activeGuide.outerPts)} className="gm-guide" />
                  </g>
                )}
              </g>
            )}
          </svg>
        </div>

        {/* Pasos de construcción + explicación del paso activo */}
        <div>
          <div className="gm-steps" role="radiogroup" aria-label={label}>
            {stepLabels.map((text, i) => (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={step === i}
                className="gm-step-btn"
                onClick={() => pickStep(i)}
              >
                {text}
              </button>
            ))}
          </div>
          <p className="gm-note" aria-live="polite">
            {stepNotes[step]}
          </p>
        </div>
      </div>

      <div className="mm-lab__foot">
        <p className="mm-lab__hint">{hint}</p>
        <div className="mm-lab__controls gm-controls">
          <div className="gm-sym-group" role="radiogroup" aria-label={symmetryLabel}>
            <span className="gm-sym-label">{symmetryLabel}</span>
            {([8, 10, 12] as Symmetry[]).map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={sym === n}
                className="gm-pill"
                onClick={() => pickSym(n)}
              >
                {n} {pointsUnit}
              </button>
            ))}
          </div>

          <label className="gm-toggle">
            <input
              type="checkbox"
              checked={showGuides}
              onChange={(e) => {
                touched.current = true;
                setShowGuides(e.target.checked);
              }}
            />
            {showGuidesLabel}
          </label>

          <div className="gm-sym-group">
            <button type="button" className="mm-btn mm-btn--text" onClick={() => pickStep(step - 1)} disabled={step === 0}>
              ← {prevLabel}
            </button>
            <button type="button" className="mm-btn mm-btn--text" onClick={() => pickStep(step + 1)} disabled={step === 4}>
              {nextLabel} →
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
