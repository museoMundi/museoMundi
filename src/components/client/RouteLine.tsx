"use client";

import { useEffect, useRef } from "react";

/**
 * Hilo de la ruta: una línea curva que une las paradas ([data-stop]) de su contenedor.
 * Solo calcula el trazado; el avance lo dibuja el CSS con --p (stroke-dashoffset sobre pathLength = 1).
 */
export function RouteLine() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    const box = svg?.parentElement;
    if (!svg || !path || !box) return;

    const draw = () => {
      const b = box.getBoundingClientRect();
      const pts = [...box.querySelectorAll<HTMLElement>("[data-stop]")].map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2 - b.left, y: r.top + r.height / 2 - b.top };
      });
      svg.setAttribute("viewBox", `0 0 ${b.width} ${b.height}`);
      if (pts.length < 2) return;
      // Curvas suaves: cada tramo sale y entra en vertical, como un hilo que cuelga entre clavos.
      let d = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const c = pts[i];
        const dy = Math.max(80, Math.abs(c.y - a.y) * 0.55);
        d += ` C ${a.x} ${a.y + dy}, ${c.x} ${c.y - dy}, ${c.x} ${c.y}`;
      }
      path.setAttribute("d", d);
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  return (
    <svg ref={svgRef} className="lp-route" aria-hidden="true" preserveAspectRatio="none">
      <path ref={pathRef} className="lp-route__path" pathLength={1} />
    </svg>
  );
}
