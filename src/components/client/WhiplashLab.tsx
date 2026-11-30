"use client";

import { useState, type CSSProperties } from "react";
import type { LabPainting } from "./CandleLab";

type PaletteId = "paris" | "vienna" | "tiffany";

const PALETTES: Record<
  PaletteId,
  { bg: string; stroke: string; gold: string; tint: string; filter: string }
> = {
  paris: {
    bg: "#f5f1e4",
    stroke: "#1c4f44",
    gold: "#b5862c",
    tint: "rgba(181, 134, 44, 0.08)",
    filter: "saturate(1.04) contrast(1.02)",
  },
  vienna: {
    bg: "#f4efe1",
    stroke: "#1f3556",
    gold: "#c8992e",
    tint: "rgba(200, 153, 46, 0.14)",
    filter: "sepia(0.16) saturate(1.18) contrast(1.05)",
  },
  tiffany: {
    bg: "#eef2ea",
    stroke: "#2b5b4c",
    gold: "#c07828",
    tint: "rgba(107, 60, 96, 0.1)",
    filter: "hue-rotate(-8deg) saturate(1.16) contrast(1.03)",
  },
};

interface Props {
  painting: LabPainting;
  label: string;
  hint: string;
  curveLabel: string;
  curveRigid: string;
  curveOrganic: string;
  haloLabel: string;
  parisLabel: string;
  viennaLabel: string;
  tiffanyLabel: string;
}

/**
 * La línea látigo (WhiplashLab): transforma en vivo una estructura rígida de ángulos rectos (0%)
 * en un marco botánico Art Nouveau de curvas en S (100%) alrededor del Zodiaco de Mucha,
 * con halo ornamental y paletas de París, Viena y Tiffany.
 */
export function WhiplashLab({
  painting,
  label,
  hint,
  curveLabel,
  curveRigid,
  curveOrganic,
  haloLabel,
  parisLabel,
  viennaLabel,
  tiffanyLabel,
}: Props) {
  const [curve, setCurve] = useState(72);
  const [halo, setHalo] = useState(65);
  const [palette, setPalette] = useState<PaletteId>("paris");

  const t = curve / 100;
  const h = halo / 100;
  const pal = PALETTES[palette];

  // Control points que doblan los laterales y el arco superior desde rectas puras (t=0) a curvas látigo (t=1).
  const bend = Math.round(t * 42);
  const arch = Math.round(t * 34);
  const curl = Math.round(t * 24);
  const radius = Math.round(t * 140);

  const leftStem = `M 34 484 C ${34 - bend} 375, ${34 + bend} 245, ${34 - Math.round(bend * 0.55)} 136 C ${34 - curl} 80, ${76 - curl} 36, 210 ${36 - Math.round(arch * 0.35)}`;
  const rightStem = `M 386 484 C ${386 + bend} 375, ${386 - bend} 245, ${386 + Math.round(bend * 0.55)} 136 C ${386 + curl} 80, ${344 + curl} 36, 210 ${36 - Math.round(arch * 0.35)}`;
  const baseVine = `M 34 484 C ${110} ${484 + Math.round(bend * 0.45)}, ${310} ${484 - Math.round(bend * 0.45)}, 386 484`;

  // 12 marcas zodiacales alrededor del halo superior.
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * 30 * Math.PI) / 180;
    const r1 = 112;
    const r2 = 128;
    return {
      x1: 210 + Math.cos(angle) * r1,
      y1: 186 + Math.sin(angle) * r1,
      x2: 210 + Math.cos(angle) * r2,
      y2: 186 + Math.sin(angle) * r2,
    };
  });

  return (
    <div
      className="an-lab"
      role="region"
      aria-label={label}
      style={
        {
          "--an-bg": pal.bg,
          "--an-stroke": pal.stroke,
          "--an-gold": pal.gold,
        } as CSSProperties
      }
    >
      <div className="an-lab__palettes" role="group" aria-label={label}>
        <button
          type="button"
          className="an-pal-btn"
          aria-pressed={palette === "paris"}
          onClick={() => setPalette("paris")}
        >
          {parisLabel}
        </button>
        <button
          type="button"
          className="an-pal-btn"
          aria-pressed={palette === "vienna"}
          onClick={() => setPalette("vienna")}
        >
          {viennaLabel}
        </button>
        <button
          type="button"
          className="an-pal-btn"
          aria-pressed={palette === "tiffany"}
          onClick={() => setPalette("tiffany")}
        >
          {tiffanyLabel}
        </button>
      </div>

      <div className="an-lab__stage" style={{ background: pal.bg }}>
        {/* Halo ornamental concéntrico detrás de la lámina */}
        <svg className="an-lab__svg" viewBox="0 0 420 520" aria-hidden="true">
          <g style={{ opacity: h, transformOrigin: "210px 186px", transform: `scale(${0.86 + h * 0.14})` }}>
            <circle cx="210" cy="186" r="136" fill="none" stroke={pal.gold} strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="210" cy="186" r="118" fill="none" stroke={pal.gold} strokeWidth="1.2" opacity="0.7" />
            {ticks.map((tk, idx) => (
              <line
                key={idx}
                x1={tk.x1}
                y1={tk.y1}
                x2={tk.x2}
                y2={tk.y2}
                stroke={pal.gold}
                strokeWidth="1.6"
              />
            ))}
          </g>
        </svg>

        {/* Obra real de Mucha recortada con arco orgánico progresivo */}
        <div
          className="an-lab__art"
          style={{
            borderRadius: `${radius}px ${radius}px ${Math.round(t * 24)}px ${Math.round(t * 24)}px`,
            borderColor: pal.gold,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={painting.src}
            srcSet={painting.srcSet}
            sizes="(min-width: 1024px) 34vw, 82vw"
            alt={painting.alt}
            style={{ filter: pal.filter }}
          />
          <span className="an-lab__veil" style={{ background: pal.tint }} aria-hidden="true" />
        </div>

        {/* Marco delantero de tallos coup de fouet */}
        <svg className="an-lab__svg an-lab__svg--front" viewBox="0 0 420 520" aria-hidden="true">
          <path d={leftStem} fill="none" stroke={pal.stroke} strokeWidth="3.2" strokeLinecap="round" />
          <path d={rightStem} fill="none" stroke={pal.stroke} strokeWidth="3.2" strokeLinecap="round" />
          <path d={baseVine} fill="none" stroke={pal.gold} strokeWidth="2.4" strokeLinecap="round" />
          <g opacity={0.25 + t * 0.75}>
            <circle cx="210" cy={36 - Math.round(arch * 0.35)} r={4 + t * 4} fill={pal.gold} />
            <path
              d={`M 34 484 Q ${34 + curl} ${484 - curl * 1.4}, ${62 + curl * 0.6} ${458 - curl * 0.5}`}
              fill="none"
              stroke={pal.stroke}
              strokeWidth="2"
            />
            <path
              d={`M 386 484 Q ${386 - curl} ${484 - curl * 1.4}, ${358 - curl * 0.6} ${458 - curl * 0.5}`}
              fill="none"
              stroke={pal.stroke}
              strokeWidth="2"
            />
          </g>
        </svg>

        <p className="an-lab__hint" aria-hidden="true">
          {hint}
        </p>
      </div>

      <div className="an-lab__controls">
        <div className="an-lab__control">
          <div className="an-lab__label">
            <label htmlFor="an-curve">{curveLabel}</label>
            <output htmlFor="an-curve">{curve}%</output>
          </div>
          <input
            id="an-curve"
            type="range"
            min={0}
            max={100}
            step={2}
            value={curve}
            onChange={(e) => setCurve(Number(e.target.value))}
          />
          <div className="an-lab__ends" aria-hidden="true">
            <span>{curveRigid}</span>
            <span>{curveOrganic}</span>
          </div>
        </div>

        <div className="an-lab__control">
          <div className="an-lab__label">
            <label htmlFor="an-halo">{haloLabel}</label>
            <output htmlFor="an-halo">{halo}%</output>
          </div>
          <input
            id="an-halo"
            type="range"
            min={0}
            max={100}
            step={5}
            value={halo}
            onChange={(e) => setHalo(Number(e.target.value))}
          />
        </div>
      </div>

      <p className="an-lab__credit">{painting.credit}</p>
    </div>
  );
}
