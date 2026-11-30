"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { LabPainting } from "./CandleLab";

/**
 * El mosaico: el retrato se rehace con teselas (canvas 2D). Cada tesela toma el color medio de su zona, con un
 * leve desorden de posición, giro y tono, como las piedras reales; entre ellas queda el mortero. Mantener pulsado
 * enseña el original. Al aparecer en pantalla, las teselas se colocan de arriba abajo una sola vez.
 */
export function MosaicLab({
  painting,
  label,
  hint,
  sizeLabel,
  countLabel,
}: {
  painting: LabPainting;
  label: string;
  hint: string;
  sizeLabel: string;
  countLabel: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState(14);
  const [count, setCount] = useState(0);
  const [peek, setPeek] = useState(false);
  const draw = useRef<(cell: number, reveal?: boolean) => void>(() => {});
  const sizeRef = useRef(14);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const img = new Image();
    img.decoding = "async";
    let ready = false;
    let raf = 0;
    const sample = document.createElement("canvas");
    const sctx = sample.getContext("2d", { willReadFrequently: true })!;
    // Pseudoaleatorio estable: cada tesela se ve igual en cada redibujado.
    const rnd = (i: number, k: number) => {
      const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
      return x - Math.floor(x);
    };

    const render = (cell: number, reveal = false) => {
      if (!ready) return;
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      const W = canvas.width;
      const H = canvas.height;
      const c = cell * dpr;
      const cols = Math.ceil(W / c);
      const rows = Math.ceil(H / c);
      if (!cols || !rows) return;
      sample.width = cols;
      sample.height = rows;
      // Recorte tipo cover hacia el rostro (parte alta de la tabla).
      const ir = img.naturalWidth / img.naturalHeight;
      const sr = W / H;
      let sw = img.naturalWidth, sh = img.naturalHeight, sx = 0, sy = 0;
      if (ir > sr) { sw = sh * sr; sx = (img.naturalWidth - sw) / 2; } else { sh = sw / sr; sy = (img.naturalHeight - sh) * 0.15; }
      sctx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const px = sctx.getImageData(0, 0, cols, rows).data;
      setCount(cols * rows);

      const paintRows = (upto: number) => {
        ctx.fillStyle = "#cdbf9f"; // mortero
        ctx.fillRect(0, 0, W, H);
        const gap = Math.max(1, c * 0.12);
        for (let y = 0; y < Math.min(rows, upto); y++) {
          for (let x = 0; x < cols; x++) {
            const i = (y * cols + x) * 4;
            const k = y * cols + x;
            const shade = (rnd(k, 1) - 0.5) * 18;
            ctx.fillStyle = `rgb(${px[i] + shade},${px[i + 1] + shade},${px[i + 2] + shade})`;
            const jx = (rnd(k, 2) - 0.5) * gap;
            const jy = (rnd(k, 3) - 0.5) * gap;
            const s = c - gap;
            ctx.save();
            ctx.translate(x * c + c / 2 + jx, y * c + c / 2 + jy);
            ctx.rotate((rnd(k, 4) - 0.5) * 0.12);
            ctx.fillRect(-s / 2, -s / 2, s, s);
            ctx.restore();
          }
        }
      };

      cancelAnimationFrame(raf);
      if (!reveal) {
        paintRows(rows);
        return;
      }
      // Colocación de las teselas, fila a fila, en 1,6 s.
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1600);
        paintRows(Math.ceil(rows * t));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    draw.current = render;

    let shown = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || shown || !ready) return;
      shown = true;
      render(sizeRef.current, !reduced);
    }, { threshold: 0.4 });
    io.observe(canvas);

    img.onload = () => {
      ready = true;
      render(sizeRef.current);
    };
    img.src = painting.src;

    const ro = new ResizeObserver(() => render(sizeRef.current));
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      img.onload = null;
    };
  }, [painting.src]);

  useEffect(() => {
    sizeRef.current = size;
    draw.current(size);
  }, [size]);

  return (
    <>
      <div
        className="mm-lab__stage mo-stage"
        style={{ aspectRatio: "4 / 5", "--media": painting.color } as CSSProperties}
        role="img"
        aria-label={`${label}. ${painting.alt}`}
        onPointerDown={() => setPeek(true)}
        onPointerUp={() => setPeek(false)}
        onPointerLeave={() => setPeek(false)}
        onPointerCancel={() => setPeek(false)}
      >
        <canvas ref={canvasRef} className="mo-canvas" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
        <img className={`mo-original${peek ? " is-on" : ""}`} src={painting.src} srcSet={painting.srcSet} sizes="(min-width: 1024px) 30vw, 80vw" alt="" loading="lazy" decoding="async" />
      </div>
      <div className="mm-lab__foot">
        <p className="mm-lab__hint">{hint}</p>
        <div className="mm-lab__controls">
          <label className="mm-range">
            {sizeLabel}
            <input type="range" min={4} max={36} step={1} value={size} onChange={(e) => setSize(Number(e.target.value))} />
          </label>
          <span className="mo-count" aria-live="polite">
            {count.toLocaleString()} {countLabel}
          </span>
        </div>
      </div>
      <p className="mm-credit cl-credit">{painting.credit}</p>
    </>
  );
}
