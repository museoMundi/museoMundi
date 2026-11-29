"use client";

import { useEffect, useRef } from "react";

/**
 * Luz rasante sobre la Cueva de las Manos (WebGL2, sin librerías).
 *
 * El relieve de la roca se deduce de la luminosidad de la foto (gradiente fino + gradiente amplio → normal),
 * y la llama de HeroTorch (--tx, --ty, --tr en el <header>) se convierte en una luz puntual baja:
 * las sombras de la piedra cambian de lado según dónde esté la antorcha.
 *
 * Si no hay WebGL2 o la textura falla, no hace nada y queda la antorcha en CSS.
 * Al estar listo, añade .has-gl al <header> y el CSS oculta la foto y el velo de la versión CSS.
 */

const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;      // tamaño del canvas en píxeles
uniform vec2 uTexSize;  // tamaño de la foto
uniform vec2 uFocus;    // encuadre (object-position) 0..1
uniform vec2 uLight;    // llama, en píxeles del canvas (origen arriba a la izquierda)
uniform float uRadius;  // alcance de la luz en píxeles
uniform float uTime;
uniform float uIntro;   // 0 → 1: los ojos se acostumbran a la oscuridad
out vec4 outColor;

// object-fit: cover con el encuadre de la obra
vec2 coverUV(vec2 uv) {
  float ca = uRes.x / uRes.y;
  float ta = uTexSize.x / uTexSize.y;
  vec2 s = ca > ta ? vec2(1.0, ta / ca) : vec2(ca / ta, 1.0);
  return uv * s + (1.0 - s) * uFocus;
}
float lum(vec2 uv) { return dot(texture(uTex, uv).rgb, vec3(0.299, 0.587, 0.114)); }
vec2 grad(vec2 uv, vec2 t) {
  return vec2(lum(uv + vec2(t.x, 0.0)) - lum(uv - vec2(t.x, 0.0)),
              lum(uv + vec2(0.0, t.y)) - lum(uv - vec2(0.0, t.y)));
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 uv = coverUV(frag / uRes);
  vec2 texel = 1.0 / uTexSize;

  vec3 albedo = pow(texture(uTex, uv).rgb, vec3(2.2));

  // Relieve: el grano fino de la piedra y las ondulaciones grandes de la pared.
  // Pesos bajos: un relieve sugerido, no una superficie arrugada que compita con las manos pintadas.
  vec2 g = grad(uv, texel * 3.0) * 0.35 + grad(uv, texel * 14.0) * 1.0;
  vec3 n = normalize(vec3(-g * 3.2, 1.0));

  // La llama: luz baja (rasante), con un parpadeo suave.
  float flicker = 1.0 + sin(uTime * 7.1) * 0.03 + sin(uTime * 13.7) * 0.02;
  vec3 lightPos = vec3(uLight, uRadius * 0.22);
  vec3 toLight = lightPos - vec3(frag, 0.0);
  vec3 L = normalize(toLight);
  float d = length(toLight.xy) / (uRadius * flicker);
  float att = smoothstep(1.25, 0.0, d);
  att *= att;

  // La pintura se lee también en las caras que miran lejos de la llama: el relieve matiza, no borra.
  float diff = mix(max(dot(n, L), 0.0), 1.0, 0.4);
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(n, H), 0.0), 32.0) * 0.1;

  vec3 warm = vec3(1.0, 0.72, 0.45);
  vec3 lit = albedo * (0.05 + warm * diff * att * 2.1 * flicker) + warm * spec * att;
  // Halo cálido del aire junto a la llama.
  lit += warm * 0.05 * smoothstep(0.55, 0.0, d);

  lit *= uIntro;
  outColor = vec4(pow(lit, vec3(1.0 / 2.2)), 1.0);
}`;

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
  return s;
}

export function HeroRelief({ src, focus }: { src: string; focus: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.closest<HTMLElement>(".lp-hero");
    if (!canvas || !hero) return;
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!gl) return; // sin WebGL2: queda la antorcha en CSS

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let disposed = false;
    let ready = false;
    const start = performance.now();
    const [fx, fy] = focus.split(" ").map((v) => parseFloat(v) / 100);

    let prog: WebGLProgram;
    try {
      prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "link");
    } catch {
      return; // un fallo del shader no rompe nada: queda la versión CSS
    }
    gl.useProgram(prog);

    // Un triángulo que cubre toda la pantalla.
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(prog, name);
    const uRes = u("uRes"), uTexSize = u("uTexSize"), uFocus = u("uFocus"), uLight = u("uLight");
    const uRadius = u("uRadius"), uTime = u("uTime"), uIntro = u("uIntro");
    gl.uniform2f(uFocus, fx || 0.5, fy || 0.5);

    const tex = gl.createTexture();
    const img = new Image();
    img.decoding = "async";
    img.src = src;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    const draw = (now: number) => {
      if (!ready) return;
      const rc = canvas.getBoundingClientRect();
      const rh = hero.getBoundingClientRect();
      const sx = canvas.width / rc.width;
      // La llama de HeroTorch vive en coordenadas del <header>; aquí, en las del canvas.
      const tx = parseFloat(hero.style.getPropertyValue("--tx")) || rh.width * 0.64;
      const ty = parseFloat(hero.style.getPropertyValue("--ty")) || rh.height * 0.42;
      const tr = parseFloat(hero.style.getPropertyValue("--tr")) || Math.max(rh.width, rh.height) * 0.36;
      gl.uniform2f(uLight, (tx + rh.left - rc.left) * sx, (ty + rh.top - rc.top) * sx);
      gl.uniform1f(uRadius, tr * 1.35 * sx);
      const t = (now - start) / 1000;
      gl.uniform1f(uTime, reduced ? 0 : t);
      // Entrada de 2,8 s con una curva que acelera al principio y se posa al final.
      const k = Math.min(1, t / 2.8);
      gl.uniform1f(uIntro, reduced ? 1 : 1 - Math.pow(1 - k, 3));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      draw(now);
      if (!reduced && visible && !disposed) raf = requestAnimationFrame(loop);
    };

    img.onload = () => {
      if (disposed) return;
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
      hero.classList.add("has-gl");
      if (reduced) draw(performance.now());
      else raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(performance.now());
    });
    ro.observe(canvas);

    // Solo dibuja mientras el hero está en pantalla.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && ready && !reduced) raf = requestAnimationFrame(loop);
    });
    io.observe(hero);

    // Con movimiento reducido la llama no se mueve sola, pero el cursor sí: redibujar al moverlo.
    const onMove = () => reduced && draw(performance.now());
    hero.addEventListener("pointermove", onMove);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      hero.removeEventListener("pointermove", onMove);
      hero.classList.remove("has-gl");
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, [src, focus]);

  return <canvas ref={ref} className="lp-hero__gl" aria-hidden="true" />;
}
