"use client";

import { useState, type CSSProperties } from "react";
import type { LabPainting } from "./CandleLab";

interface Props {
  derain: LabPainting;
  matisse: LabPainting;
  label: string;
  hint: string;
  intensityLabel: string;
  intensityLow: string;
  intensityHigh: string;
  hueLabel: string;
  derainLabel: string;
  matisseLabel: string;
  resetLabel: string;
}

/**
 * El tubo sin mezclar (FauveLab): compara el «color local» contenido (0%) con la explosión
 * cromática fauvista (100%) y permite rotar la rueda de matiz (-60° a +60°) para comprobar
 * la regla de Matisse: si las relaciones cromáticas funcionan, el cuadro sigue vibrando.
 */
export function FauveLab({
  derain,
  matisse,
  label,
  hint,
  intensityLabel,
  intensityLow,
  intensityHigh,
  hueLabel,
  derainLabel,
  matisseLabel,
  resetLabel,
}: Props) {
  const [work, setWork] = useState<"derain" | "matisse">("derain");
  const [intensity, setIntensity] = useState(80);
  const [hue, setHue] = useState(0);

  const painting = work === "derain" ? derain : matisse;
  // 0% = paisaje apagado (saturación 0.25), 80% = original 1905 (~1.05), 100% = máxima fiebre fauve (1.45).
  const sat = (0.25 + (intensity / 100) * 1.2).toFixed(2);
  const con = (0.92 + (intensity / 100) * 0.22).toFixed(2);
  const filter = `saturate(${sat}) contrast(${con}) hue-rotate(${hue}deg)`;

  return (
    <div className="fv-lab" role="region" aria-label={label}>
      <div className="fv-lab__top">
        <div className="fv-lab__switch" role="group" aria-label={label}>
          <button
            type="button"
            className="fv-chip"
            aria-pressed={work === "derain"}
            onClick={() => setWork("derain")}
          >
            {derainLabel}
          </button>
          <button
            type="button"
            className="fv-chip"
            aria-pressed={work === "matisse"}
            onClick={() => setWork("matisse")}
          >
            {matisseLabel}
          </button>
        </div>
        <button
          type="button"
          className="fv-reset"
          onClick={() => {
            setIntensity(80);
            setHue(0);
          }}
        >
          {resetLabel}
        </button>
      </div>

      <div className="fv-lab__stage" style={{ "--r": painting.ratio } as CSSProperties}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={painting.src}
          srcSet={painting.srcSet}
          sizes="(min-width: 1024px) 44vw, 90vw"
          alt={painting.alt}
          style={{ filter }}
        />
        <div className="fv-lab__swatches" aria-hidden="true">
          <span style={{ background: "#cf341c", filter: `hue-rotate(${hue}deg) saturate(${sat})` }} />
          <span style={{ background: "#0f7a5a", filter: `hue-rotate(${hue}deg) saturate(${sat})` }} />
          <span style={{ background: "#e0a112", filter: `hue-rotate(${hue}deg) saturate(${sat})` }} />
          <span style={{ background: "#2a4eb8", filter: `hue-rotate(${hue}deg) saturate(${sat})` }} />
        </div>
        <p className="fv-lab__hint" aria-hidden="true">
          {hint}
        </p>
      </div>

      <div className="fv-lab__controls">
        <div className="fv-lab__control">
          <div className="fv-lab__label">
            <label htmlFor="fv-intensity">{intensityLabel}</label>
            <output htmlFor="fv-intensity">{intensity}%</output>
          </div>
          <input
            id="fv-intensity"
            type="range"
            min={0}
            max={100}
            step={5}
            value={intensity}
            onChange={(e) => setIntensity(Number(e.target.value))}
          />
          <div className="fv-lab__ends" aria-hidden="true">
            <span>{intensityLow}</span>
            <span>{intensityHigh}</span>
          </div>
        </div>

        <div className="fv-lab__control">
          <div className="fv-lab__label">
            <label htmlFor="fv-hue">{hueLabel}</label>
            <output htmlFor="fv-hue">{hue > 0 ? `+${hue}°` : `${hue}°`}</output>
          </div>
          <input
            id="fv-hue"
            type="range"
            min={-60}
            max={60}
            step={5}
            value={hue}
            onChange={(e) => setHue(Number(e.target.value))}
          />
          <div className="fv-lab__ends" aria-hidden="true">
            <span>-60°</span>
            <span>0°</span>
            <span>+60°</span>
          </div>
        </div>
      </div>

      <p className="fv-lab__credit">{painting.credit}</p>
    </div>
  );
}
