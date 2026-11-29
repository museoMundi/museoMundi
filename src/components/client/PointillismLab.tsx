"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { LabPainting } from "@/components/client/CandleLab";

/**
 * Laboratorio de puntillismo (Post-Impresionismo), en WebGL2.
 * Vuelve a pintar una obra con puntos. En «colores puros», cada zona se divide en puntos de su color saturado y de su
 * complementario, en la proporción que hace que el ojo los mezcle en el color original (mezcla óptica, como Seurat).
 * Solo dibuja cuando algo cambia: no hay bucle de animación.
 */

const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes, uTexSize;
uniform float uCell;   // tamaño del punto en píxeles del canvas
uniform float uPure;   // 0 = color medio, 1 = colores puros
out vec4 outColor;


float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

vec3 sampleCell(vec2 centerPx) {
  vec2 uv = clamp(centerPx / uRes, 0.0, 1.0);
  // Mipmap a la escala del punto: el color medio de toda la zona, no un píxel suelto.
  float lod = log2(max(1.0, uCell * uTexSize.x / uRes.x));
  return pow(textureLod(uTex, uv, lod).rgb, vec3(2.2));
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 paper = pow(vec3(0.96, 0.93, 0.85), vec3(2.2));
  vec3 col = paper;

  // Retícula desplazada media celda en filas alternas, para que los puntos no formen columnas.
  float row = floor(frag.y / uCell);
  vec2 p = vec2(frag.x - mod(row, 2.0) * uCell * 0.5, frag.y);
  vec2 cell = floor(p / uCell);
  vec2 local = p / uCell - cell;
  vec2 centerPx = (cell + 0.5) * uCell + vec2(mod(row, 2.0) * uCell * 0.5, 0.0);
  vec3 c = sampleCell(centerPx);

  if (uPure < 0.5) {
    float r = 0.44 + hash(cell) * 0.08;
    float d = length(local - 0.5) - r;
    col = mix(c, paper, smoothstep(-0.03, 0.03, d));
  } else {
    // Mezcla óptica de complementarios: cada zona se pinta con puntos de su color más saturado (S)
    // y puntos de su complementario (C), en la proporción que hace que el promedio vuelva a ser el color original:
    // S = g + 2·(c − g), C = g − 0,8·(c − g)  →  c = mezcla(S, C, 1/2,8).
    vec3 lc = pow(c, vec3(1.0 / 2.2));
    // La foto del museo es más apagada que el lienzo: un poco más de contraste y color antes de separar.
    lc = clamp((lc - 0.5) * 1.18 + 0.5, 0.0, 1.0);
    float g = dot(lc, vec3(0.299, 0.587, 0.114));
    lc = clamp(vec3(g) + 1.25 * (lc - g), 0.0, 1.0);
    vec3 A = clamp(vec3(g) + 2.0 * (lc - g), 0.0, 1.0);
    vec3 B = clamp(vec3(g) - 0.8 * (lc - g), 0.0, 1.0);
    float bt = 1.0 / 2.8; // proporción de complementarios para que el promedio sea el color original
    // Cada zona se parte en 2 × 2 puntos; cada uno toma un pigmento según la proporción.
    vec2 sub = floor(local * 2.0);
    vec2 sl = local * 2.0 - sub;
    float pick = hash(cell * 2.0 + sub + 0.37);
    vec3 pig = pow(pick < bt ? B : A, vec3(2.2));
    float r = 0.42 + hash(cell + sub) * 0.07;
    float d = length(sl - 0.5) - r;
    col = mix(pig, paper, smoothstep(-0.05, 0.05, d));
  }
  outColor = vec4(pow(col, vec3(1.0 / 2.2)), 1.0);
}`;

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
  return s;
}

type Props = {
  painting: LabPainting;
  label: string;
  hint: string;
  sizeLabel: string;
  modeLabel: string;
  modes: { mean: string; pure: string };
  noGl: string;
};

export function PointillismLab({ painting, label, hint, sizeLabel, modeLabel, modes, noGl }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const draw = useRef<(cell: number, pure: boolean) => void>(() => {});
  const [cell, setCell] = useState(9);
  const [pure, setPure] = useState(true);
  const [gl, setGl] = useState<"pending" | "on" | "off">("pending");
  const state = useRef({ cell: 9, pure: true });

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("webgl2", { antialias: false, preserveDrawingBuffer: false });
    if (!ctx) {
      setGl("off");
      return;
    }
    const g = ctx;
    let prog: WebGLProgram;
    try {
      prog = g.createProgram()!;
      g.attachShader(prog, compile(g, g.VERTEX_SHADER, VERT));
      g.attachShader(prog, compile(g, g.FRAGMENT_SHADER, FRAG));
      g.linkProgram(prog);
      if (!g.getProgramParameter(prog, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(prog) ?? "link");
    } catch {
      setGl("off");
      return;
    }
    g.useProgram(prog);
    const buf = g.createBuffer();
    g.bindBuffer(g.ARRAY_BUFFER, buf);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    const aPos = g.getAttribLocation(prog, "aPos");
    g.enableVertexAttribArray(aPos);
    g.vertexAttribPointer(aPos, 2, g.FLOAT, false, 0, 0);
    const uRes = g.getUniformLocation(prog, "uRes"), uTexSize = g.getUniformLocation(prog, "uTexSize");
    const uCell = g.getUniformLocation(prog, "uCell"), uPure = g.getUniformLocation(prog, "uPure");

    let ready = false;
    let scale = 1;
    const tex = g.createTexture();
    const img = new Image();
    img.decoding = "async";

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(r.width * scale));
      canvas.height = Math.max(1, Math.round(r.height * scale));
      g.viewport(0, 0, canvas.width, canvas.height);
      g.uniform2f(uRes, canvas.width, canvas.height);
    };
    draw.current = (c, p) => {
      if (!ready) return;
      g.uniform1f(uCell, c * scale);
      g.uniform1f(uPure, p ? 1 : 0);
      g.drawArrays(g.TRIANGLES, 0, 3);
    };

    img.onload = () => {
      g.bindTexture(g.TEXTURE_2D, tex);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img);
      g.generateMipmap(g.TEXTURE_2D);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      g.uniform2f(uTexSize, img.naturalWidth, img.naturalHeight);
      ready = true;
      resize();
      draw.current(state.current.cell, state.current.pure);
      setGl("on");
    };
    img.src = painting.src;

    const ro = new ResizeObserver(() => {
      resize();
      draw.current(state.current.cell, state.current.pure);
    });
    ro.observe(canvas);
    return () => {
      ro.disconnect();
      img.onload = null;
      g.deleteTexture(tex);
      g.deleteBuffer(buf);
      g.deleteProgram(prog);
    };
  }, [painting.src]);

  const update = (c: number, p: boolean) => {
    state.current = { cell: c, pure: p };
    draw.current(c, p);
  };

  return (
    <>
      <div
        className="mm-lab__stage pl-stage"
        data-gl={gl}
        role="img"
        aria-label={label}
        style={{ aspectRatio: String(painting.ratio), "--media": painting.color } as CSSProperties}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados por pnpm works */}
        <img className="pl-stage__img" src={painting.src} srcSet={painting.srcSet} sizes="(min-width: 1024px) 50vw, 90vw" alt={painting.alt} loading="lazy" decoding="async" />
        <canvas ref={canvasRef} className="pl-stage__gl" aria-hidden="true" />
      </div>
      <div className="mm-lab__foot">
        <p className="mm-lab__hint">{gl === "off" ? noGl : hint}</p>
        <div className="mm-lab__controls pl-controls">
          <label className="mm-range">
            {sizeLabel}
            <input
              type="range"
              min={3}
              max={32}
              step={1}
              value={cell}
              disabled={gl === "off"}
              onChange={(e) => {
                const v = Number(e.target.value);
                setCell(v);
                update(v, pure);
              }}
            />
          </label>
          <div className="pl-modes" role="group" aria-label={modeLabel}>
            {([false, true] as const).map((p) => (
              <button
                key={String(p)}
                type="button"
                aria-pressed={pure === p}
                disabled={gl === "off"}
                onClick={() => {
                  setPure(p);
                  update(cell, p);
                }}
              >
                {p ? modes.pure : modes.mean}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="mm-credit cl-credit">{painting.credit}</p>
    </>
  );
}
