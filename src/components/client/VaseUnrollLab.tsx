"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type RolloutPhoto = {
  src: string;
  ratio: number;
  color: string;
  /** Fracción del ancho de la fotografía que corresponde a una vuelta exacta de 360° (las fotos de despliegue repiten un pequeño margen). */
  period: number;
  credit: string;
  alt: string;
};

/**
 * Laboratorio de Olmeca y maya: girar un vaso cilíndrico maya y ver su escena extendida en un despliegue fotográfico.
 * El cilindro 3D se dibuja en un <canvas> proyectando columnas de la fotografía real del Met (estilo códice, 600–800)
 * con escorzo cilíndrico (cos θ), curvatura de borde y sombreado de estudio. Arrastrar el vaso, arrastrar la banda
 * desplegada, usar el control deslizante o las flechas del teclado (Mayús para pasos de 45°).
 */
export function VaseUnrollLab({
  photo,
  label,
  hint,
  vesselLabel,
  rolloutLabel,
  angleLabel,
  resetLabel,
}: {
  photo: RolloutPhoto;
  label: string;
  hint: string;
  vesselLabel: string;
  rolloutLabel: string;
  angleLabel: string;
  resetLabel: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rolloutRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Ángulo de giro en grados [0, 360).
  const [angle, setAngle] = useState(0);
  const [imgReady, setImgReady] = useState(false);
  const [canvasOk, setCanvasOk] = useState(true);
  const touched = useRef(false);
  const angleRef = useRef(0);
  const vaseDrag = useRef<{ startX: number; fromAngle: number } | null>(null);
  const stripDrag = useRef(false);

  const setAngleSafe = useCallback((deg: number) => {
    const norm = ((deg % 360) + 360) % 360;
    angleRef.current = norm;
    setAngle(norm);
  }, []);

  const userTurn = useCallback(
    (deg: number) => {
      touched.current = true;
      setAngleSafe(deg);
    },
    [setAngleSafe],
  );

  // Carga de la imagen de despliegue una sola vez.
  useEffect(() => {
    let active = true;
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (!active) return;
      imgRef.current = img;
      setImgReady(true);
    };
    img.src = photo.src;
    return () => {
      active = false;
    };
  }, [photo.src]);

  // Dibujo del cilindro proyectado en Canvas 2D.
  const draw = useCallback(
    (deg: number) => {
      const canvas = canvasRef.current;
      const img = imgRef.current;
      if (!canvas || !img) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        setCanvasOk(false);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = canvas.clientWidth || 220;
      const cssH = canvas.clientHeight || 270;
      const w = Math.max(1, Math.round(cssW * dpr));
      const h = Math.max(1, Math.round(cssH * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.clearRect(0, 0, w, h);

      // Geometría del vaso cilíndrico dentro del lienzo.
      const radius = Math.min(w * 0.34, h * 0.28);
      const vaseH = radius * 2.55;
      const cx = w / 2;
      const topY = (h - vaseH) * 0.44;
      const rimCurve = radius * 0.14;

      // Sombra suave en la base del vaso.
      ctx.save();
      const shadowGrad = ctx.createRadialGradient(
        cx,
        topY + vaseH + rimCurve * 0.65,
        radius * 0.1,
        cx,
        topY + vaseH + rimCurve * 0.65,
        radius * 1.18,
      );
      shadowGrad.addColorStop(0, "rgba(24, 20, 14, 0.42)");
      shadowGrad.addColorStop(0.7, "rgba(24, 20, 14, 0.14)");
      shadowGrad.addColorStop(1, "rgba(24, 20, 14, 0)");
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(cx, topY + vaseH + rimCurve * 0.65, radius * 1.18, rimCurve * 1.45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Interior del borde superior (boca del vaso).
      ctx.save();
      const rimGrad = ctx.createLinearGradient(cx - radius, topY, cx + radius, topY);
      rimGrad.addColorStop(0, "#4b2517");
      rimGrad.addColorStop(0.5, "#6b3824");
      rimGrad.addColorStop(1, "#35190f");
      ctx.fillStyle = rimGrad;
      ctx.beginPath();
      ctx.ellipse(cx, topY, radius, rimCurve, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Cuerpo cilíndrico: recorremos las columnas horizontales del frente [-radius, +radius].
      const periodPx = img.naturalWidth * photo.period;
      const overlapPx = Math.min(img.naturalWidth - periodPx, periodPx * 0.06);
      const srcY = img.naturalHeight * 0.01;
      const srcH = img.naturalHeight * 0.94;
      const centerU = ((deg / 360) * periodPx + periodPx) % periodPx;
      const xStart = Math.floor(cx - radius);
      const xEnd = Math.ceil(cx + radius);
      const sliceW = Math.max(1.5, periodPx / (radius * 2 * Math.PI));

      for (let x = xStart; x <= xEnd; x++) {
        const nx = (x - cx) / radius; // [-1, 1]
        if (nx < -1 || nx > 1) continue;
        const phi = Math.asin(nx); // [-π/2, π/2]
        const cosPhi = Math.cos(phi);

        // Coordenada horizontal en la fotografía de despliegue (envuelta en 360° exactos).
        let u = (centerU + (phi / (Math.PI * 2)) * periodPx) % periodPx;
        if (u < 0) u += periodPx;

        // Curvatura elíptica del borde superior e inferior.
        const dy = rimCurve * cosPhi;
        const colTop = topY + dy;
        const colH = vaseH;

        ctx.drawImage(img, u, srcY, sliceW, srcH, x, colTop, 1.35, colH);
        // Fundido suave en el empalme de 0° usando el solapamiento real del despliegue del Met.
        if (overlapPx > 4 && u < overlapPx) {
          const alpha = 1 - u / overlapPx;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.drawImage(img, periodPx + u, srcY, sliceW, srcH, x, colTop, 1.35, colH);
          ctx.restore();
        }

        // Sombreado cilíndrico de estudio: luz suave desde arriba a la izquierda + sombra en los bordes.
        const light = Math.cos(phi + 0.35);
        const shade = 0.56 * Math.pow(1 - cosPhi, 1.55) + Math.max(0, -light) * 0.22;
        if (shade > 0.01) {
          ctx.fillStyle = `rgba(18, 13, 9, ${Math.min(0.68, shade).toFixed(3)})`;
          ctx.fillRect(x, colTop, 1.35, colH);
        }

        // Brillo sutil del engobe cerámico pulido.
        const spec = Math.pow(Math.max(0, Math.cos(phi + 0.42)), 14) * 0.16;
        if (spec > 0.01) {
          ctx.fillStyle = `rgba(255, 248, 232, ${spec.toFixed(3)})`;
          ctx.fillRect(x, colTop, 1.35, colH);
        }
      }

      // Contorno sutil del borde superior para cerrar la boca del vaso.
      ctx.save();
      ctx.strokeStyle = "rgba(138, 45, 26, 0.55)";
      ctx.lineWidth = Math.max(1, dpr);
      ctx.beginPath();
      ctx.ellipse(cx, topY, radius, rimCurve, 0, 0, Math.PI);
      ctx.stroke();
      ctx.restore();
    },
    [photo.period],
  );

  // Redibuja al cambiar ángulo, al cargar la imagen o al cambiar tamaño.
  useEffect(() => {
    if (imgReady) draw(angle);
  }, [angle, imgReady, draw]);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      if (imgRef.current) draw(angleRef.current);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [draw]);

  // Demostración al entrar en pantalla: gira el vaso suavemente 220° una vez (si nadie lo ha tocado).
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now() + 450;
        const duration = 3200;
        const target = 220;
        const step = (now: number) => {
          if (touched.current) return;
          const t = Math.min(1, Math.max(0, (now - start) / duration));
          const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          setAngleSafe(target * ease);
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [setAngleSafe]);

  // Convierte un clic o arrastre sobre la banda desplegada en el ángulo correspondiente.
  const angleFromStrip = (clientX: number) => {
    const el = rolloutRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const frac = Math.min(1, Math.max(0, (clientX - rect.left) / Math.max(1, rect.width)));
    userTurn((frac / photo.period) * 360);
  };

  // Posición de la ventana visible (180° = media vuelta = photo.period / 2 del despliegue).
  const periodPct = photo.period * 100;
  const centerPct = (angle / 360) * periodPct;
  const halfWinPct = periodPct / 4; // ±90° visible en el frente del cilindro
  const winStart = centerPct - halfWinPct;
  const winEnd = centerPct + halfWinPct;

  // Segmentos visibles (puede envolverse al pasar por 0° / 360°).
  const spans: { left: number; width: number }[] = [];
  if (winStart < 0) {
    spans.push({ left: 0, width: winEnd });
    spans.push({ left: periodPct + winStart, width: -winStart });
  } else if (winEnd > periodPct) {
    spans.push({ left: winStart, width: periodPct - winStart });
    spans.push({ left: 0, width: winEnd - periodPct });
  } else {
    spans.push({ left: winStart, width: winEnd - winStart });
  }

  return (
    <>
      <div
        ref={stageRef}
        className="mm-lab__stage vu-stage"
        role="group"
        aria-label={label}
        style={{ "--media": photo.color } as CSSProperties}
      >
        {/* Izquierda: el vaso cilíndrico en 3D */}
        <div className="vu-vase-col">
          <div
            className="vu-vase"
            role="slider"
            tabIndex={0}
            aria-label={vesselLabel}
            aria-valuemin={0}
            aria-valuemax={360}
            aria-valuenow={Math.round(angle)}
            aria-valuetext={`${angleLabel}: ${Math.round(angle)}°`}
            onPointerDown={(e) => {
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              vaseDrag.current = { startX: e.clientX, fromAngle: angleRef.current };
            }}
            onPointerMove={(e) => {
              if (!vaseDrag.current) return;
              // Arrastrar hacia la izquierda gira el vaso en sentido natural para avanzar por la escena.
              const dx = e.clientX - vaseDrag.current.startX;
              userTurn(vaseDrag.current.fromAngle - dx * 0.9);
            }}
            onPointerUp={() => (vaseDrag.current = null)}
            onPointerCancel={() => (vaseDrag.current = null)}
            onKeyDown={(e) => {
              const step = e.shiftKey ? 45 : 10;
              if (e.key === "ArrowRight" || e.key === "ArrowUp") userTurn(angleRef.current + step);
              else if (e.key === "ArrowLeft" || e.key === "ArrowDown") userTurn(angleRef.current - step);
              else if (e.key === "Home") userTurn(0);
              else if (e.key === "End") userTurn(359);
              else return;
              e.preventDefault();
            }}
          >
            {canvasOk ? (
              <canvas ref={canvasRef} className="vu-canvas" aria-hidden="true" />
            ) : (
              /* Respaldo sin Canvas: muestra la fotografía real */
              <img src={photo.src} alt={photo.alt} className="vu-fallback" />
            )}
          </div>
          <p className="vu-caption">
            <span>{vesselLabel}</span>
            <span className="vu-deg">{Math.round(angle)}°</span>
          </p>
        </div>

        {/* Derecha: el despliegue fotográfico plano con ventana sincronizada */}
        <div className="vu-rollout-col">
          <div
            ref={rolloutRef}
            className="vu-strip"
            style={{ aspectRatio: String(photo.ratio) }}
            onPointerDown={(e) => {
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              stripDrag.current = true;
              angleFromStrip(e.clientX);
            }}
            onPointerMove={(e) => {
              if (stripDrag.current) angleFromStrip(e.clientX);
            }}
            onPointerUp={() => (stripDrag.current = false)}
            onPointerCancel={() => (stripDrag.current = false)}
          >
            <img src={photo.src} alt={photo.alt} className="vu-strip__img" draggable={false} />
            {/* Velo suave sobre la parte que queda en la cara oculta del vaso */}
            <div className="vu-strip__veil" aria-hidden="true" />
            {/* Ventanas iluminadas que muestran exactamente la cara visible del cilindro */}
            {spans.map((sp, i) => (
              <div
                key={i}
                className="vu-strip__win"
                style={{ left: `${sp.left}%`, width: `${sp.width}%` }}
                aria-hidden="true"
              >
                <img
                  src={photo.src}
                  alt=""
                  className="vu-strip__win-img"
                  style={{
                    width: `${10000 / Math.max(1, sp.width)}%`,
                    left: `${(-sp.left * 100) / Math.max(1, sp.width)}%`,
                  }}
                  draggable={false}
                />
              </div>
            ))}
            {/* Línea central: el punto exacto que mira hacia el visitante */}
            <span className="vu-strip__axis" style={{ left: `${centerPct}%` }} aria-hidden="true" />
          </div>
          <div className="vu-scale" aria-hidden="true">
            <span style={{ left: "0%" }} className="vu-scale__tick vu-scale__tick--start">0°</span>
            <span style={{ left: `${periodPct * 0.25}%` }} className="vu-scale__tick">90°</span>
            <span style={{ left: `${periodPct * 0.5}%` }} className="vu-scale__tick">180°</span>
            <span style={{ left: `${periodPct * 0.75}%` }} className="vu-scale__tick">270°</span>
            <span style={{ left: `${periodPct}%` }} className="vu-scale__tick vu-scale__end">360°</span>
          </div>
          <p className="vu-caption">{rolloutLabel}</p>
        </div>
      </div>

      <div className="mm-lab__foot">
        <p className="mm-lab__hint">{hint}</p>
        <div className="mm-lab__controls">
          <label className="mm-range">
            {angleLabel}
            <input
              type="range"
              min={0}
              max={360}
              step={1}
              value={Math.round(angle)}
              onChange={(e) => userTurn(Number(e.target.value))}
            />
          </label>
          <button type="button" className="mm-btn mm-btn--text" onClick={() => userTurn(0)}>
            {resetLabel}
          </button>
        </div>
      </div>
      <p className="mm-credit cl-credit">{photo.credit}</p>
    </>
  );
}
