"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { LabPainting } from "./CandleLab";

/**
 * La tormenta y la escala (canvas 2D): sobre Balleneros de Turner, el visitante controla los dos resortes
 * visuales de lo sublime romántico: la atmósfera tormentosa (niebla, contraste, luz que rompe las nubes y
 * viento oblicuo) y la inmensidad del cielo (bajar el horizonte para empequeñecer la presencia humana).
 */
export function SublimeLab({
  painting,
  label,
  hint,
  stormLabel,
  calmEnd,
  stormEnd,
  skyLabel,
  closeEnd,
  vastEnd,
}: {
  painting: LabPainting;
  label: string;
  hint: string;
  stormLabel: string;
  calmEnd: string;
  stormEnd: string;
  skyLabel: string;
  closeEnd: string;
  vastEnd: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [storm, setStorm] = useState(72);
  const [sky, setSky] = useState(65);
  const [ready, setReady] = useState(false);
  const stateRef = useRef({ storm: 72, sky: 65 });
  const drawRef = useRef<() => void>(() => {});
  const interactedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.decoding = "async";
    let raf = 0;

    const render = () => {
      if (!img.naturalWidth) return;
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = Math.round(r.width * dpr);
      const H = Math.round(r.height * dpr);
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }

      const st = stateRef.current.storm / 100; // 0 = calma clara, 1 = tormenta sublime
      const sk = stateRef.current.sky / 100;   // 0 = escala cercana, 1 = cielo inmenso

      // Escala y desplazamiento del encuadre: al aumentar "sky", bajamos el horizonte y abrimos el cielo.
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = W / H;
      const zoom = 1.24 - sk * 0.24; // 1.24 (cercano) → 1.00 (vasto)
      const baseSw = cr > ir ? img.naturalWidth : img.naturalHeight * cr;
      const baseSh = cr > ir ? img.naturalWidth / cr : img.naturalHeight;
      const sw = baseSw / zoom;
      const sh = baseSh / zoom;
      const sx = (img.naturalWidth - sw) * 0.5;
      // Al subir sk, el recorte sube hacia el cielo (sy → 0) para que el mar/barco queden más bajos y pequeños.
      const sy = (img.naturalHeight - sh) * (0.72 - sk * 0.65);

      ctx.save();
      // Contraste y temperatura: calma más serena y clara → tormenta dramática de Turner.
      ctx.filter = `contrast(${(92 + st * 38).toFixed(0)}%) saturate(${(85 + st * 35).toFixed(0)}%) brightness(${(106 - st * 14).toFixed(0)}%)`;
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);
      ctx.restore();

      // Veladura de cielo tormentoso en la parte superior cuando sube sk y st.
      if (st > 0.05) {
        const skyGrad = ctx.createLinearGradient(0, 0, 0, H * (0.42 + sk * 0.3));
        skyGrad.addColorStop(0, `rgba(14, 20, 28, ${(st * (0.28 + sk * 0.34)).toFixed(3)})`);
        skyGrad.addColorStop(0.55, `rgba(28, 38, 50, ${(st * 0.16).toFixed(3)})`);
        skyGrad.addColorStop(1, "rgba(28, 38, 50, 0)");
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, W, H);

        // Resplandor ámbar rompiendo entre las nubes (la luz de Turner).
        const glow = ctx.createRadialGradient(W * 0.52, H * (0.58 - sk * 0.18), W * 0.04, W * 0.52, H * (0.58 - sk * 0.18), W * 0.48);
        glow.addColorStop(0, `rgba(240, 194, 110, ${(st * 0.26).toFixed(3)})`);
        glow.addColorStop(0.5, `rgba(200, 109, 59, ${(st * 0.1).toFixed(3)})`);
        glow.addColorStop(1, "rgba(200, 109, 59, 0)");
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, H);
        ctx.globalCompositeOperation = "source-over";

        // Ráfagas oblicuas de lluvia y espuma deterministas (sin parpadeo).
        const count = Math.round(st * 55);
        ctx.strokeStyle = `rgba(236, 231, 220, ${(st * 0.18).toFixed(3)})`;
        ctx.lineWidth = Math.max(1, dpr * 0.85);
        ctx.beginPath();
        for (let i = 0; i < count; i++) {
          const rx = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
          const ry = ((Math.sin(i * 78.233) * 43758.5453) % 1 + 1) % 1;
          const x = rx * W;
          const y = ry * H;
          const len = (24 + (i % 5) * 12) * dpr * st;
          ctx.moveTo(x, y);
          ctx.lineTo(x - len * 0.55, y + len);
        }
        ctx.stroke();

        // Viñeta de profundidad nocturna en los bordes.
        const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, W * 0.28, W * 0.5, H * 0.5, W * 0.72);
        vig.addColorStop(0, "rgba(12, 16, 20, 0)");
        vig.addColorStop(1, `rgba(12, 16, 20, ${(st * 0.45).toFixed(3)})`);
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, W, H);
      }

      // Línea sutil de horizonte para hacer visible la proporción cielo / mar.
      const horizonY = H * (0.52 + sk * 0.28);
      ctx.save();
      ctx.strokeStyle = "rgba(227, 178, 90, 0.55)";
      ctx.lineWidth = Math.max(1, dpr);
      ctx.setLineDash([4 * dpr, 5 * dpr]);
      ctx.beginPath();
      ctx.moveTo(W * 0.04, horizonY);
      ctx.lineTo(W * 0.18, horizonY);
      ctx.moveTo(W * 0.82, horizonY);
      ctx.lineTo(W * 0.96, horizonY);
      ctx.stroke();
      ctx.restore();
    };

    drawRef.current = render;

    img.onload = () => {
      render();
      setReady(true);
    };
    img.src = painting.src;

    const ro = new ResizeObserver(() => render());
    ro.observe(canvas);

    // Demostración suave al entrar en pantalla: sube de calma (15 %) a tormenta sublime (72 %).
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || reduced || interactedRef.current) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1600;
        const step = (now: number) => {
          if (interactedRef.current) return;
          const k = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - k, 3);
          const sVal = Math.round(15 + eased * 57);
          const kVal = Math.round(20 + eased * 45);
          stateRef.current = { storm: sVal, sky: kVal };
          setStorm(sVal);
          setSky(kVal);
          render();
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.35 }
    );
    io.observe(stage);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [painting.src]);

  const onStorm = (val: number) => {
    interactedRef.current = true;
    stateRef.current.storm = val;
    setStorm(val);
    drawRef.current();
  };

  const onSky = (val: number) => {
    interactedRef.current = true;
    stateRef.current.sky = val;
    setSky(val);
    drawRef.current();
  };

  return (
    <div ref={stageRef} aria-label={label}>
      <div className="sl-stage" style={{ "--r": painting.ratio, "--media": painting.color } as CSSProperties}>
        {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
        <img className="sl-stage__img" src={painting.src} srcSet={painting.srcSet} sizes="(min-width: 1024px) 46vw, 90vw" alt={painting.alt} />
        <canvas ref={canvasRef} className={`sl-stage__canvas${ready ? " is-ready" : ""}`} aria-hidden="true" />
      </div>

      <div className="sl-controls">
        <label className="sl-slider">
          <span className="sl-slider__ends">
            <span>{calmEnd}</span>
            <output aria-live="polite">
              {stormLabel} · {storm}%
            </output>
            <span>{stormEnd}</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={storm}
            aria-label={stormLabel}
            onChange={(e) => onStorm(Number(e.target.value))}
          />
        </label>

        <label className="sl-slider">
          <span className="sl-slider__ends">
            <span>{closeEnd}</span>
            <output aria-live="polite">
              {skyLabel} · {sky}%
            </output>
            <span>{vastEnd}</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={sky}
            aria-label={skyLabel}
            onChange={(e) => onSky(Number(e.target.value))}
          />
        </label>
      </div>

      <p className="mm-lab__hint">{hint}</p>
      <p className="mm-credit mm-credit--below">{painting.credit}</p>
    </div>
  );
}
