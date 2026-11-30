"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { LabPainting } from "./CandleLab";

interface SliceItem {
  id: string;
  painting: LabPainting;
  pos: string;
  phrase: Record<Locale, string>;
}

interface Props {
  lang: Locale;
  slices: SliceItem[];
  label: string;
  unfoldBtn: string;
  foldsBtn: string;
  headLabel: string;
  torsoLabel: string;
  baseLabel: string;
  prevLabel: string;
  nextLabel: string;
}

const VERBS: Record<Locale, string[]> = {
  es: ["beberá", "soñará con", "atravesará", "despertará"],
  en: ["shall drink", "dreams of", "crosses", "awakens"],
};

const ENDS: Record<Locale, string[]> = {
  es: ["el vino nuevo.", "la luna mecánica.", "un desierto sin relojes.", "la selva de terciopelo."],
  en: ["the new wine.", "the mechanical moon.", "a clockless desert.", "the velvet jungle."],
};

/**
 * El cadáver exquisito (ExquisiteLab): juego surrealista de 1925 en tres bandas plegadas
 * (cabeza, centro y base) construidas con fragmentos reales de obras del museo.
 */
export function ExquisiteLab({
  lang,
  slices,
  label,
  unfoldBtn,
  foldsBtn,
  headLabel,
  torsoLabel,
  baseLabel,
  prevLabel,
  nextLabel,
}: Props) {
  const count = slices.length;
  const [head, setHead] = useState(0);
  const [torso, setTorso] = useState(1 % count);
  const [base, setBase] = useState(2 % count);
  const [showFolds, setShowFolds] = useState(true);
  const [roll, setRoll] = useState(0);

  const step = (current: number, delta: number) => (current + delta + count) % count;

  const unfoldRandom = () => {
    setRoll((r) => {
      const next = r + 1;
      setHead((next * 2 + 1) % count);
      setTorso((next * 3 + 2) % count);
      setBase((next * 5 + 3) % count);
      return next;
    });
  };

  const dreamSentence = `${slices[head].phrase[lang]} ${VERBS[lang][(torso + roll) % VERBS[lang].length]} ${ENDS[lang][(base + roll) % ENDS[lang].length]}`;

  const bands = [
    { key: "head", label: headLabel, idx: head, set: setHead, posY: "20%" },
    { key: "torso", label: torsoLabel, idx: torso, set: setTorso, posY: "52%" },
    { key: "base", label: baseLabel, idx: base, set: setBase, posY: "82%" },
  ];

  return (
    <div className="sr-lab" role="region" aria-label={label}>
      <div className="sr-lab__top">
        <button type="button" className="sr-unfold" onClick={unfoldRandom}>
          {unfoldBtn}
        </button>
        <button
          type="button"
          className="sr-folds-btn"
          aria-pressed={showFolds}
          onClick={() => setShowFolds((v) => !v)}
        >
          {foldsBtn}
        </button>
      </div>

      <div className="sr-corpse" data-folds={showFolds ? "true" : "false"}>
        {bands.map((b) => {
          const item = slices[b.idx];
          return (
            <div key={b.key} className="sr-band">
              <div className="sr-band__img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.painting.src}
                  srcSet={item.painting.srcSet}
                  sizes="(min-width: 1024px) 38vw, 88vw"
                  alt={item.painting.alt}
                  style={{ objectPosition: `50% ${b.posY}` }}
                />
              </div>
              <div className="sr-band__controls">
                <button
                  type="button"
                  className="sr-arrow"
                  aria-label={`${prevLabel} · ${b.label}`}
                  onClick={() => b.set((c) => step(c, -1))}
                >
                  ‹
                </button>
                <span className="sr-band__tag">{b.label}</span>
                <button
                  type="button"
                  className="sr-arrow"
                  aria-label={`${nextLabel} · ${b.label}`}
                  onClick={() => b.set((c) => step(c, 1))}
                >
                  ›
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <blockquote className="sr-dream-line">«{dreamSentence}»</blockquote>
      <p className="sr-lab__credit">
        {slices[head].painting.alt.split(",")[0]} · {slices[torso].painting.alt.split(",")[0]} ·{" "}
        {slices[base].painting.alt.split(",")[0]}
      </p>
    </div>
  );
}
