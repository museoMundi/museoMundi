"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Contrapposto: una figura de líneas que pasa de la postura del kurós (simétrica, hombros y caderas paralelos)
 * a la de Policleto (peso en una pierna: la cadera de ese lado sube y el hombro de ese lado baja).
 * Al lado, el kurós y el Diadúmeno reales se encienden según el control. Al entrar en pantalla, la figura
 * hace sola una vez el gesto; con movimiento reducido no se anima.
 */

type Ref = { src: string; alt: string };

const rad = (d: number) => (d * Math.PI) / 180;

function figure(t: number) {
  // Coordenadas en un lienzo de 200 × 420. La pierna de apoyo es la de la izquierda del dibujo.
  const hipC = { x: 100 + t * 4, y: 205 };
  const hipTilt = rad(-9 * t); // la cadera de la pierna de apoyo sube
  const shoulderTilt = rad(7 * t); // y el hombro de ese lado baja
  const hw = 24;
  const sw = 40;
  const hipL = { x: hipC.x - Math.cos(hipTilt) * hw, y: hipC.y + Math.sin(hipTilt) * hw };
  const hipR = { x: hipC.x + Math.cos(hipTilt) * hw, y: hipC.y - Math.sin(hipTilt) * hw };
  const neck = { x: 100 - t * 3, y: 96 };
  const shL = { x: neck.x - Math.cos(shoulderTilt) * sw, y: neck.y + 6 + Math.sin(shoulderTilt) * sw };
  const shR = { x: neck.x + Math.cos(shoulderTilt) * sw, y: neck.y + 6 - Math.sin(shoulderTilt) * sw };
  const head = { x: neck.x - t * 3, y: 66 };
  // Pierna de apoyo: recta, el pie bajo el cuello. Pierna libre: la rodilla se dobla y el talón se levanta.
  const ankleL = { x: 94 - t * 2, y: 398 };
  const kneeL = { x: (hipL.x + ankleL.x) / 2 - t * 2, y: (hipL.y + ankleL.y) / 2 };
  const ankleR = { x: 116 + t * 16, y: 398 - t * 10 };
  const kneeR = { x: 114 + t * 14, y: 300 + t * 4 };
  // En el kurós el pie izquierdo está adelantado: se insinúa con un pie un poco más largo.
  const footL = { x: ankleL.x - 12 - (1 - t) * 6, y: 404 };
  const footR = { x: ankleR.x + 10, y: ankleR.y + 6 + t * 2 };
  const elbowL = { x: shL.x - 6, y: shL.y + 56 };
  const handL = { x: shL.x - 4 + t * 2, y: shL.y + 112 };
  const elbowR = { x: shR.x + 6 + t * 4, y: shR.y + 56 };
  const handR = { x: shR.x + 2 + t * 10, y: shR.y + 108 - t * 4 };
  return { hipC, hipL, hipR, neck, shL, shR, head, ankleL, kneeL, ankleR, kneeR, footL, footR, elbowL, handL, elbowR, handR };
}

const pt = (p: { x: number; y: number }) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
const extend = (a: { x: number; y: number }, b: { x: number; y: number }, k: number) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return [
    { x: a.x - dx * k, y: a.y - dy * k },
    { x: b.x + dx * k, y: b.y + dy * k },
  ];
};

export function ContrappostoLab({
  label,
  sliderLabel,
  ends,
  notes,
  hint,
  refs,
}: {
  label: string;
  sliderLabel: string;
  ends: [string, string];
  notes: { shoulders: string; hips: string; axis: string };
  hint: string;
  refs: [Ref, Ref];
}) {
  const [t, setT] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  // Demostración al entrar en pantalla: del kurós al contrapposto, una sola vez.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = stage.current!;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now() + 400;
      const step = (now: number) => {
        if (touched.current) return;
        const k = Math.min(1, Math.max(0, (now - start) / 1800));
        setT(0.5 - Math.cos(k * Math.PI) / 2);
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const f = figure(t);
  const [sh0, sh1] = extend(f.shL, f.shR, 0.45);
  const [hp0, hp1] = extend(f.hipL, f.hipR, 0.9);

  return (
    <>
      <div className="mm-lab__stage cp-stage" ref={stage}>
        <figure className="cp-ref" style={{ opacity: 0.35 + (1 - t) * 0.65 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
          <img src={refs[0].src} alt={refs[0].alt} loading="lazy" decoding="async" />
          <figcaption>{ends[0]}</figcaption>
        </figure>
        <svg className="cp-fig" viewBox="0 0 200 420" role="img" aria-label={label}>
          {/* Guías: hombros, caderas y eje del peso */}
          <line className="cp-guide cp-guide--axis" x1={f.neck.x} y1={f.neck.y - 40} x2={f.ankleL.x} y2={f.ankleL.y + 6} />
          <line className="cp-guide" x1={sh0.x} y1={sh0.y} x2={sh1.x} y2={sh1.y} />
          <line className="cp-guide" x1={hp0.x} y1={hp0.y} x2={hp1.x} y2={hp1.y} />
          <text className="cp-note" x={sh1.x + 4} y={sh1.y + 4}>{notes.shoulders}</text>
          <text className="cp-note" x={hp1.x + 4} y={hp1.y + 4}>{notes.hips}</text>
          {/* Cuerpo */}
          <polyline className="cp-limb" points={[f.shL, f.elbowL, f.handL].map(pt).join(" ")} />
          <polyline className="cp-limb" points={[f.shR, f.elbowR, f.handR].map(pt).join(" ")} />
          <polygon className="cp-torso" points={[f.shL, f.shR, f.hipR, f.hipL].map(pt).join(" ")} />
          <polyline className="cp-limb cp-limb--leg" points={[f.hipL, f.kneeL, f.ankleL, f.footL].map(pt).join(" ")} />
          <polyline className="cp-limb cp-limb--leg" points={[f.hipR, f.kneeR, f.ankleR, f.footR].map(pt).join(" ")} />
          <line className="cp-limb" x1={f.neck.x} y1={f.neck.y} x2={f.head.x} y2={f.head.y + 14} />
          <ellipse className="cp-head" cx={f.head.x} cy={f.head.y} rx={15} ry={18} transform={`rotate(${(-6 * t).toFixed(1)} ${f.head.x} ${f.head.y})`} />
        </svg>
        <figure className="cp-ref" style={{ opacity: 0.35 + t * 0.65 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
          <img src={refs[1].src} alt={refs[1].alt} loading="lazy" decoding="async" />
          <figcaption>{ends[1]}</figcaption>
        </figure>
      </div>
      <div className="mm-lab__foot">
        <p className="mm-lab__hint">{hint}</p>
        <div className="mm-lab__controls">
          <label className="mm-range cp-range">
            {sliderLabel}
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={t}
              onChange={(e) => {
                touched.current = true;
                setT(Number(e.target.value));
              }}
            />
          </label>
        </div>
      </div>
    </>
  );
}
