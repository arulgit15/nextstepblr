"use client";

import React, { useEffect, useRef } from "react";

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform vec3 u_accent;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  float aspect = u_res.x / max(1.0, u_res.y);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  vec2 m = vec2((u_mouse.x - 0.5) * aspect, (0.5 - u_mouse.y));
  float t = u_time * 0.22;

  float q = fbm(p * 1.9 + vec2(t, -t * 0.7));
  float r = fbm(p * 2.4 + vec2(q * 1.4 - m.x * 0.45, q * 1.1 - m.y * 0.45) + t * 0.45);

  float ribbon = smoothstep(0.42, 0.84, r);
  float core = smoothstep(0.66, 0.96, r * q * 2.2);

  float cursorDist = length(p - m);
  float cursorGlow = exp(-cursorDist * 3.2) * 0.35;

  float vignette = smoothstep(1.15, 0.18, length(p));
  vec3 col = vec3(0.0);
  col += u_accent * (ribbon * 0.28 + core * 0.52 + cursorGlow * 0.75) * vignette;
  col += vec3(1.0) * core * 0.06 * vignette;

  gl_FragColor = vec4(col, clamp(ribbon * 0.8 + core + cursorGlow, 0.0, 0.92));
}
`;

export function AmbientShaderCanvas({
  className = "",
  intensity = 0.75,
}: {
  className?: string;
  intensity?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktopFine = window.matchMedia(
      "(min-width: 768px) and (pointer: fine)"
    ).matches;
    if (prefersReduced || !isDesktopFine) return;

    let disposed = false;
    let rafId = 0;
    let timerId = 0;
    let isVisible = true;
    let gl: WebGLRenderingContext | null = null;
    const mouse = { x: 0.68, y: 0.38, tx: 0.68, ty: 0.38 };

    function parseAccentRgb(): [number, number, number] {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue("--ns-accent-rgb")
        .trim();
      const parts = raw.split(",").map((n) => parseFloat(n.trim()));
      if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
        return [parts[0] / 255, parts[1] / 255, parts[2] / 255];
      }
      return [254 / 255, 0, 0];
    }

    function compile(
      ctx: WebGLRenderingContext,
      type: number,
      src: string
    ): WebGLShader | null {
      const shader = ctx.createShader(type);
      if (!shader) return null;
      ctx.shaderSource(shader, src);
      ctx.compileShader(shader);
      if (!ctx.getShaderParameter(shader, ctx.COMPILE_STATUS)) {
        ctx.deleteShader(shader);
        return null;
      }
      return shader;
    }

    let uRes: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uMouse: WebGLUniformLocation | null = null;
    let uAccent: WebGLUniformLocation | null = null;
    let startTime = 0;

    function resize() {
      if (!canvas || !gl) return;
      const isMobile = window.innerWidth < 768;
      const dpr = isMobile ? 0.65 : Math.min(window.devicePixelRatio || 1, 1.25);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }

    function initGl() {
      if (disposed || !canvas) return;
      gl = canvas.getContext("webgl", {
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
      if (!gl) return;

      const vs = compile(gl, gl.VERTEX_SHADER, VERT_SRC);
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      if (!vs || !fs) return;

      const prog = gl.createProgram();
      if (!prog) return;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

      gl.useProgram(prog);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW
      );
      const loc = gl.getAttribLocation(prog, "a_pos");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      uRes = gl.getUniformLocation(prog, "u_res");
      uTime = gl.getUniformLocation(prog, "u_time");
      uMouse = gl.getUniformLocation(prog, "u_mouse");
      uAccent = gl.getUniformLocation(prog, "u_accent");

      resize();
      startTime = performance.now();
      if (isVisible) renderFrame(startTime);
    }

    let lastAccentCheck = 0;
    let accentVec: [number, number, number] = [1, 0, 0];

    function renderFrame(now: number) {
      if (disposed || !gl || !canvas || !isVisible) {
        rafId = 0;
        return;
      }
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      if (now - lastAccentCheck > 1500) {
        accentVec = parseAccentRgb();
        lastAccentCheck = now;
      }

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (now - startTime) * 0.001);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform3f(uAccent, accentVec[0], accentVec[1], accentVec[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = requestAnimationFrame(renderFrame);
    }

    function onMove(e: PointerEvent) {
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mouse.tx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      mouse.ty = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && gl && !rafId) {
          rafId = requestAnimationFrame(renderFrame);
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(wrap);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    timerId = window.setTimeout(initGl, 500);

    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(rafId);
      if (timerId) window.clearTimeout(timerId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        opacity: intensity,
        backgroundImage:
          "radial-gradient(ellipse 68% 58% at 68% 36%, rgba(var(--ns-accent-rgb), 0.24), transparent 70%)",
      }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
