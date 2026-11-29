"use client";

import { useEffect, useRef } from "react";

/**
 * Una obra que se convierte en puntos de color (WebGL2), para contar el puntillismo con la propia imagen.
 *
 *  mode="resolve": al cargar, la obra aparece como puntos grandes que se van achicando hasta resolverse en la pintura.
 *  mode="scroll":  la obra se descompone en puntos a medida que avanza el scroll (lee --p del ancestro [data-progress]),
 *                  justo cuando el texto cuenta que «de cerca, son miles de toques de color».
 *
 * Los puntos son de color saturado y su complementario, en la proporción que devuelve el color original (mezcla óptica).
 * Sin WebGL2 o con movimiento reducido no dibuja nada y se ve la obra tal cual.
 */

const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes, uTexSize, uFocus;
uniform float uCell;  // tamaño del punto en píxeles del canvas
uniform float uDots;  // 0 = la obra tal cual, 1 = solo puntos
out vec4 outColor;

vec2 coverUV(vec2 uv) {
  float ca = uRes.x / uRes.y, ta = uTexSize.x / uTexSize.y;
  vec2 s = ca > ta ? vec2(1.0, ta / ca) : vec2(ca / ta, 1.0);
  return uv * s + (1.0 - s) * uFocus;
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 original = texture(uTex, coverUV(frag / uRes)).rgb;

  float row = floor(frag.y / uCell);
  vec2 p = vec2(frag.x - mod(row, 2.0) * uCell * 0.5, frag.y);
  vec2 cell = floor(p / uCell);
  vec2 local = p / uCell - cell;
  vec2 centerPx = (cell + 0.5) * uCell + vec2(mod(row, 2.0) * uCell * 0.5, 0.0);
  float lod = log2(max(1.0, uCell * uTexSize.x / uRes.x));
  vec3 lc = textureLod(uTex, coverUV(clamp(centerPx / uRes, 0.0, 1.0)), lod).rgb;

  lc = clamp((lc - 0.5) * 1.18 + 0.5, 0.0, 1.0);
  float g = dot(lc, vec3(0.299, 0.587, 0.114));
  lc = clamp(vec3(g) + 1.25 * (lc - g), 0.0, 1.0);
  vec3 A = clamp(vec3(g) + 2.0 * (lc - g), 0.0, 1.0);
  vec3 B = clamp(vec3(g) - 0.8 * (lc - g), 0.0, 1.0);

  vec2 sub = floor(local * 2.0);
  vec2 sl = local * 2.0 - sub;
  vec3 pig = hash(cell * 2.0 + sub + 0.37) < 1.0 / 2.8 ? B : A;
  float r = 0.42 + hash(cell + sub) * 0.07;
  float d = length(sl - 0.5) - r;
  vec3 paper = vec3(0.96, 0.93, 0.85);
  vec3 dots = mix(pig, paper, smoothstep(-0.05, 0.05, d));

  outColor = vec4(mix(original, dots, uDots), 1.0);
}`;

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
  return s;
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export function DotsCanvas({ src, focus = "50% 50%", mode }: { src: string; focus?: string; mode: "resolve" | "scroll" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = canvas.getContext("webgl2", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    let prog: WebGLProgram;
    try {
      prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error("link");
    } catch {
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = U("uRes"), uTexSize = U("uTexSize"), uFocus = U("uFocus"), uCell = U("uCell"), uDots = U("uDots");
    const [fx, fy] = focus.split(" ").map((v) => parseFloat(v) / 100);
    gl.uniform2f(uFocus, fx || 0.5, fy || 0.5);

    let scale = 1;
    let ready = false;
    let raf = 0;
    let visible = false;
    let start = 0;
    const host = canvas.closest<HTMLElement>("[data-progress]");

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      // El canvas puede estar escalado por CSS (zoom): su tamaño de layout es offsetWidth.
      scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round((canvas.offsetWidth || r.width) * scale));
      canvas.height = Math.max(1, Math.round((canvas.offsetHeight || r.height) * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    const frame = (now: number) => {
      if (!ready) return;
      let cell: number;
      let dots: number;
      let done = false;
      if (mode === "resolve") {
        // 3,2 s: puntos grandes → puntos finos → la pintura.
        const t = Math.min(1, (now - start) / 3200);
        const e = easeOut(t);
        cell = 44 - 40 * e;
        dots = 1 - Math.max(0, (t - 0.55) / 0.45);
        done = t >= 1;
        if (done) canvas.dataset.done = "";
      } else {
        const p = parseFloat(host?.style.getPropertyValue("--p") || "0") || 0;
        const k = Math.min(1, Math.max(0, (p - 0.4) / 0.4));
        cell = 7;
        dots = easeOut(k);
      }
      gl.uniform1f(uCell, cell * scale);
      gl.uniform1f(uDots, dots);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      // Solo en el zoom: el lienzo se oculta mientras no hay puntos y deja ver la foto escalada debajo.
      if (mode === "scroll") canvas.style.opacity = dots > 0.001 ? "1" : "0";
      if (visible && !done) raf = requestAnimationFrame(frame);
    };

    const tex = gl.createTexture();
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform2f(uTexSize, img.naturalWidth, img.naturalHeight);
      ready = true;
      resize();
      start = performance.now();
      // En la entrada, el lienzo sustituye a la foto (que sigue siendo el respaldo sin WebGL2).
      if (mode === "resolve") canvas.parentElement?.classList.add("dots-on");
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };
    img.src = src;

    const ro = new ResizeObserver(() => {
      resize();
      // Redimensionar borra el lienzo: siempre se redibuja (también el estado final de la entrada).
      if (ready) raf = requestAnimationFrame(frame);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && ready) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      img.onload = null;
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, [src, focus, mode]);

  return <canvas ref={ref} className="dots-canvas" aria-hidden="true" />;
}
