/**
 * Motor de reiluminación (WebGL2, sin librerías): una foto o una pintura iluminada por una llama.
 *
 * El relieve se deduce de la luminosidad de la imagen (gradiente fino + amplio → normal) y la llama
 * es una luz puntual baja y cálida. Lo usan el hero (la Cueva de las Manos) y el laboratorio de la vela.
 * Devuelve null si no hay WebGL2 o el shader falla: quien lo usa conserva su versión sin WebGL.
 */

export type RelightOptions = {
  src: string;
  /** Encuadre de la imagen (object-position), en porcentajes: "50% 40%". */
  focus?: string;
  /** Fuerza del relieve: 0 = plano, 3 = piedra, 1.5 = lienzo. */
  relief?: number;
  /** Luz que queda en lo que la llama no toca (0 = negro total). */
  ambient?: number;
  /** Cuánto se lee la imagen en las caras que miran lejos de la llama (0 – 1). */
  floor?: number;
  /** Ganancia de la luz cálida. */
  gain?: number;
  /** Dibujar la llama de la vela en el punto de luz. */
  flame?: boolean;
  onReady?: () => void;
};

export type Relight = {
  /** Punto de luz y alcance, en píxeles CSS del canvas. */
  setLight: (x: number, y: number, radius: number) => void;
  draw: (timeSeconds: number, intro?: number) => void;
  resize: () => void;
  destroy: () => void;
};

const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes, uTexSize, uFocus, uLight;
uniform float uRadius, uTime, uIntro, uRelief, uAmbient, uFloor, uGain, uFlame;
out vec4 outColor;

vec2 coverUV(vec2 uv) {
  float ca = uRes.x / uRes.y, ta = uTexSize.x / uTexSize.y;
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

  vec2 g = grad(uv, texel * 3.0) * 0.35 + grad(uv, texel * 14.0) * 1.0;
  vec3 n = normalize(vec3(-g * uRelief, 1.0));

  float flicker = 1.0 + sin(uTime * 7.1) * 0.03 + sin(uTime * 13.7) * 0.02;
  vec3 toLight = vec3(uLight, uRadius * 0.22) - vec3(frag, 0.0);
  vec3 L = normalize(toLight);
  float d = length(toLight.xy) / (uRadius * flicker);
  float att = smoothstep(1.25, 0.0, d);
  att *= att;

  float diff = mix(max(dot(n, L), 0.0), 1.0, uFloor);
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(n, H), 0.0), 32.0) * 0.12;

  vec3 warm = vec3(1.0, 0.72, 0.45);
  vec3 lit = albedo * (uAmbient + warm * diff * att * uGain * flicker) + warm * spec * att;
  lit += warm * 0.05 * smoothstep(0.55, 0.0, d);

  // La llama: un núcleo casi blanco con forma de gota y un halo ámbar.
  if (uFlame > 0.5) {
    vec2 q = (frag - uLight) / (uRes.y * 0.022);
    q.y += 0.6;
    float drop = length(vec2(q.x * (1.6 + q.y * 0.35), q.y * 0.62));
    float core = smoothstep(1.0, 0.15, drop) * flicker;
    float halo = exp(-dot(q, q) * 0.08) * 0.45;
    lit += vec3(1.0, 0.93, 0.78) * core * 1.6 + warm * halo;
    // El cabo de cera bajo la llama, más claro arriba (donde la llama lo toca) y con bordes suaves.
    vec2 c = (frag - uLight) / (uRes.y * 0.022);
    float body = smoothstep(0.55, 0.38, abs(c.x)) * smoothstep(0.75, 1.05, c.y) * smoothstep(5.2, 4.8, c.y);
    float wick = smoothstep(0.09, 0.0, abs(c.x)) * smoothstep(0.35, 0.55, c.y) * smoothstep(1.0, 0.8, c.y);
    vec3 wax = mix(vec3(0.95, 0.86, 0.70), vec3(0.35, 0.27, 0.20), clamp((c.y - 1.0) / 4.0, 0.0, 1.0));
    wax *= 0.75 + 0.25 * smoothstep(0.5, -0.5, c.x);
    lit = mix(lit, wax, body);
    lit = mix(lit, vec3(0.08, 0.05, 0.03), wick);
  }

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

export function createRelight(canvas: HTMLCanvasElement, o: RelightOptions): Relight | null {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
  if (!gl) return null;

  let prog: WebGLProgram;
  try {
    prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "link");
  } catch {
    return null;
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const U = {
    res: u("uRes"), texSize: u("uTexSize"), focus: u("uFocus"), light: u("uLight"), radius: u("uRadius"),
    time: u("uTime"), intro: u("uIntro"), relief: u("uRelief"), ambient: u("uAmbient"), floor: u("uFloor"),
    gain: u("uGain"), flame: u("uFlame"),
  };
  const [fx, fy] = (o.focus ?? "50% 50%").split(" ").map((v) => parseFloat(v) / 100);
  gl.uniform2f(U.focus, fx || 0.5, fy || 0.5);
  gl.uniform1f(U.relief, o.relief ?? 3.2);
  gl.uniform1f(U.ambient, o.ambient ?? 0.05);
  gl.uniform1f(U.floor, o.floor ?? 0.4);
  gl.uniform1f(U.gain, o.gain ?? 2.1);
  gl.uniform1f(U.flame, o.flame ? 1 : 0);

  let scale = 1;
  let ready = false;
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
    gl.uniform2f(U.texSize, img.naturalWidth, img.naturalHeight);
    ready = true;
    resize();
    o.onReady?.();
  };
  img.src = o.src;

  function resize() {
    const r = canvas.getBoundingClientRect();
    scale = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(r.width * scale));
    canvas.height = Math.max(1, Math.round(r.height * scale));
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform2f(U.res, canvas.width, canvas.height);
  }

  return {
    setLight(x, y, radius) {
      gl.uniform2f(U.light, x * scale, y * scale);
      gl.uniform1f(U.radius, radius * scale);
    },
    draw(t, intro = 1) {
      if (!ready) return;
      gl.uniform1f(U.time, t);
      gl.uniform1f(U.intro, intro);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    resize,
    destroy() {
      img.onload = null;
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    },
  };
}
