"use client";

import { useState, type CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import type { LabPainting } from "./CandleLab";

const WORD_POOLS: Record<Locale, string[][]> = {
  es: [
    ["EL", "PARAGUAS", "TALLADO", "EN", "PORCELANA", "CANTA", "SOBRE", "UN", "TRANVÍA", "ROJO", "1917", "DADA"],
    ["TIJERAS", "AZULES", "DESPIERTAN", "AL", "RELOJ", "DE", "ZÚRICH", "SIN", "PERMISO", "DEL", "MUSEO", "!!"],
    ["R. MUTT", "FIRMA", "LA", "LLUVIA", "CON", "BIGOTES", "DE", "PERIÓDICO", "Y", "CAFÉ", "FRÍO", "DADA"],
    ["UN", "CABALLITO", "DE", "MADERA", "CRUZA", "EL", "CABARET", "VOLTAIRE", "AL", "REVÉS", "HOY", "1922"],
  ],
  en: [
    ["THE", "PORCELAIN", "UMBRELLA", "SINGS", "ABOARD", "A", "RED", "TRAM", "IN", "ZURICH", "1917", "DADA"],
    ["BLUE", "SCISSORS", "WAKE", "THE", "CLOCK", "WITHOUT", "MUSEUM", "PERMISSION", "TONIGHT", "AT", "NOON", "!!"],
    ["R. MUTT", "SIGNS", "THE", "RAIN", "WITH", "NEWSPRINT", "WHISKERS", "AND", "COLD", "COFFEE", "NOW", "DADA"],
    ["A", "WOODEN", "HOBBYHORSE", "CROSSES", "CABARET", "VOLTAIRE", "UPSIDE", "DOWN", "TODAY", "ONLY", "1922", "?!"],
  ],
};

const STYLES = ["serif", "sans", "mono", "stamp"] as const;

interface Props {
  lang: Locale;
  fountain: LabPainting;
  label: string;
  shakeBtn: string;
  modeCutup: string;
  modeReady: string;
  readyToggleOff: string;
  readyToggleOn: string;
  readyNoteOff: string;
  readyNoteOn: string;
  tapHint: string;
}

/**
 * El sombrero de Tristan Tzara (DadaPoemLab): generador interactivo de poemas recortados
 * de periódico al azar (receta de 1920) y prueba de contexto readymade sobre Fuente de Duchamp.
 */
export function DadaPoemLab({
  lang,
  fountain,
  label,
  shakeBtn,
  modeCutup,
  modeReady,
  readyToggleOff,
  readyToggleOn,
  readyNoteOff,
  readyNoteOn,
  tapHint,
}: Props) {
  const [mode, setMode] = useState<"cutup" | "ready">("cutup");
  const [seed, setSeed] = useState(0);
  const [tilts, setTilts] = useState<number[]>(() => [-4, 3, -2, 5, -3, 2, -5, 4, -2, 3, -4, 6]);
  const [inMuseum, setInMuseum] = useState(true);

  const pool = WORD_POOLS[lang];
  const baseWords = pool[seed % pool.length];
  // Reordenamiento determinista + variación al agitar el sombrero
  const words = baseWords.map((_, i) => baseWords[(i * (seed % 3 === 0 ? 1 : 5) + seed * 3) % baseWords.length]);

  const shake = () => {
    setSeed((s) => s + 1);
    setTilts((prev) => prev.map((deg, i) => ((deg + (i % 2 === 0 ? 5 : -7) + 12) % 17) - 8));
  };

  const flipWord = (index: number) => {
    setTilts((prev) => prev.map((deg, i) => (i === index ? (deg > 0 ? -7 : 7) : deg)));
  };

  return (
    <div className="dd-lab" role="region" aria-label={label}>
      <div className="dd-lab__top">
        <div className="dd-lab__switch" role="group" aria-label={label}>
          <button type="button" className="dd-chip" aria-pressed={mode === "cutup"} onClick={() => setMode("cutup")}>
            {modeCutup}
          </button>
          <button type="button" className="dd-chip" aria-pressed={mode === "ready"} onClick={() => setMode("ready")}>
            {modeReady}
          </button>
        </div>

        {mode === "cutup" ? (
          <button type="button" className="dd-shake" onClick={shake}>
            {shakeBtn}
          </button>
        ) : (
          <button
            type="button"
            className="dd-shake"
            aria-pressed={inMuseum}
            onClick={() => setInMuseum((v) => !v)}
          >
            {inMuseum ? readyToggleOn : readyToggleOff}
          </button>
        )}
      </div>

      {mode === "cutup" ? (
        <div className="dd-board">
          <div className="dd-cutups">
            {words.map((word, i) => {
              const tone = STYLES[(i + seed) % STYLES.length];
              return (
                <button
                  key={`${seed}-${i}`}
                  type="button"
                  className="dd-clip"
                  data-tone={tone}
                  style={{ "--rot": `${tilts[i]}deg` } as CSSProperties}
                  onClick={() => flipWord(i)}
                >
                  {word}
                </button>
              );
            })}
          </div>
          <p className="dd-board__hint">{tapHint}</p>
        </div>
      ) : (
        <div className="dd-ready" data-museum={inMuseum ? "true" : "false"}>
          <div className="dd-ready__frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={fountain.src} srcSet={fountain.srcSet} sizes="(min-width: 1024px) 36vw, 85vw" alt={fountain.alt} />
          </div>
          <div className="dd-ready__plaque">
            <p className="dd-ready__tag">{inMuseum ? readyToggleOn : readyToggleOff}</p>
            <p className="dd-ready__note">{inMuseum ? readyNoteOn : readyNoteOff}</p>
          </div>
        </div>
      )}

      <p className="dd-lab__credit">
        {mode === "cutup" ? `Tristan Tzara, 1920 · #${seed + 1}` : fountain.credit}
      </p>
    </div>
  );
}
