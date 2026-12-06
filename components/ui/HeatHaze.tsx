"use client";

/**
 * HeatHaze: WebGL heat shimmer over a photograph. The page's one signature
 * effect: the hero photo wavers like air above a grill. Distortion rises
 * from the bottom edge, is strongest near the cursor, and a faint ember
 * glow breathes along the base.
 *
 * Raw WebGL (no library). Draws the image with object-cover maths so it
 * lines up exactly with the <Image> beneath it, then fades in once the
 * texture is ready. Renders nothing for reduced-motion visitors, when
 * WebGL is unavailable, or if the image cannot be loaded cross-origin,
 * so the plain photo always remains as the fallback. Pauses offscreen.
 */
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uImg;
uniform vec2 uFocus;
uniform vec2 uMouse;
uniform float uTime;
uniform float uMouseOn;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  frag.y = uRes.y - frag.y;                       // top-left origin like CSS
  vec2 p = frag / uRes;                           // 0..1 screen

  // heat rises: strongest at the bottom, fading by mid-height
  float rise = smoothstep(0.35, 1.0, p.y);
  // cursor adds a local pocket of shimmer
  float d = distance(p * vec2(uRes.x / uRes.y, 1.0), uMouse * vec2(uRes.x / uRes.y, 1.0));
  float pocket = uMouseOn * smoothstep(0.32, 0.0, d);
  float strength = 0.0032 * rise + 0.006 * pocket;

  vec2 q = vec2(p.x * 7.0, p.y * 4.0 + uTime * 0.9);
  vec2 offset = vec2(noise(q) - 0.5, noise(q + 17.3) - 0.5) * 2.0 * strength;

  // object-cover mapping with focal point
  float scale = max(uRes.x / uImg.x, uRes.y / uImg.y);
  vec2 size = uImg * scale;
  vec2 origin = (uRes - size) * uFocus;
  vec2 uv = (frag - origin) / size + offset;

  vec3 col = texture2D(uTex, clamp(uv, 0.001, 0.999)).rgb;

  // ember glow breathing along the base
  float glow = smoothstep(0.55, 1.0, p.y) * (0.06 + 0.03 * sin(uTime * 1.3 + p.x * 6.0));
  col += vec3(1.0, 0.45, 0.15) * glow;

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function HeatHaze({
  src,
  focus = [0.5, 0.5],
  className,
}: {
  src: string;
  /** object-position as fractions, e.g. [0.65, 0.5] for "65% 50%" */
  focus?: [number, number];
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uImg = u("uImg"), uFocus = u("uFocus"), uMouse = u("uMouse");
    const uTime = u("uTime"), uMouseOn = u("uMouseOn");
    gl.uniform2f(uFocus, focus[0], focus[1]);

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    const mouse = { x: 0.5, y: 0.7, tx: 0.5, ty: 0.7, on: 0, ton: 0 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = (e.clientY - r.top) / r.height;
      mouse.ton = mouse.ty >= 0 && mouse.ty <= 1 ? 1 : 0;
    };
    const onLeave = () => (mouse.ton = 0);

    let raf = 0;
    let running = false;
    let disposed = false;
    const start = performance.now();
    const tick = () => {
      if (!running) return;
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      mouse.on += (mouse.ton - mouse.on) * 0.05;
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uMouseOn, mouse.on);
      gl.uniform1f(uTime, (performance.now() - start) / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(tick);
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.onload = () => {
      if (disposed) return;
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      } catch {
        return; // tainted image: keep the plain photo
      }
      gl.uniform2f(uImg, img.naturalWidth, img.naturalHeight);
      resize();
      running = true;
      raf = requestAnimationFrame(tick);
      setReady(true);
    };
    img.src = src;

    const io = new IntersectionObserver(([entry]) => {
      const visible = entry?.isIntersecting ?? true;
      if (visible && !running && img.complete && img.naturalWidth) {
        running = true;
        raf = requestAnimationFrame(tick);
      } else if (!visible && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      disposed = true;
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [src, focus[0], focus[1]]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn("transition-opacity duration-[1200ms]", ready ? "opacity-100" : "opacity-0", className)}
    />
  );
}
