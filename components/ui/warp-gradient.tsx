"use client";

import { useEffect, useMemo, useRef, useState, type ComponentProps, type Ref } from "react";
import { useInView } from "@/components/ui/warp-gradient-utils/use-in-view";
import { cn } from "@/lib/utils";

const MAX_COLORS = 5;
const MAX_PIXELS = 900_000;

const VERTEX = `#version 300 es
in vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 u_size;
uniform float u_dpr;
uniform float u_clock;
uniform float u_scale;
uniform float u_turn;
uniform vec4 u_palette[${MAX_COLORS}];
uniform int u_count;
uniform int u_pattern;
uniform float u_density;
uniform float u_softness;
uniform float u_warp;
uniform float u_turbulence;
out vec4 outColor;

float hash(vec2 cell) {
  return fract(sin(dot(cell, vec2(41.37, 289.13))) * 17853.217);
}

float lean(vec2 cell, vec2 offset) {
  float angle = 6.2831853 * hash(cell);
  return dot(vec2(cos(angle), sin(angle)), offset);
}

float noise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  vec2 fade = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float bottom = mix(lean(cell, f), lean(cell + vec2(1.0, 0.0), f - vec2(1.0, 0.0)), fade.x);
  float top = mix(lean(cell + vec2(0.0, 1.0), f - vec2(0.0, 1.0)), lean(cell + 1.0, f - 1.0), fade.x);
  return mix(bottom, top, fade.y);
}

const mat2 TURN = mat2(0.8776, 0.4794, -0.4794, 0.8776);

float layered(vec2 p, int layers) {
  float sum = 0.0;
  float weight = 0.55;
  for (int i = 0; i < 5; i++) {
    if (i >= layers) break;
    sum += weight * noise(p);
    p = TURN * p * 1.97 + vec2(3.7, -1.9);
    weight *= 0.5;
  }
  return sum;
}

void main() {
  // Use CSS pixels so the scale is consistent across viewports and pixel densities.
  vec2 p = (gl_FragCoord.xy - 0.5 * u_size) / u_dpr * mix(0.0065, 0.0012, u_scale);
  float c = cos(u_turn);
  float s = sin(u_turn);
  p = mat2(c, s, -s, c) * p;

  float t = 0.15 * u_clock;
  int layers = 1 + int(u_turbulence * 4.0 + 0.5);
  vec2 drift = vec2(t, -0.6 * t);
  vec2 q = 0.6 * p;
  vec2 first = vec2(layered(q + drift, layers), layered(q + vec2(5.3, -2.1) - drift, layers));
  vec2 second = vec2(
    layered(q + 1.8 * first + vec2(-4.6, 7.2) + drift.yx, layers),
    layered(q + 1.8 * first + vec2(8.1, 1.4) - 0.5 * drift, layers)
  );
  vec2 w = p + 1.8 * u_warp * second;

  float field;
  if (u_pattern == 0) {
    field = 0.5 + 0.5 * sin(3.14159265 * mix(0.5, 3.5, u_density) * w.y);
  } else if (u_pattern == 1) {
    float k = mix(1.0, 5.0, u_density);
    field = 0.5 + 0.5 * sin(k * w.x) * sin(k * w.y);
  } else {
    float spread = mix(2.5, 0.1, u_density);
    field = smoothstep(-spread, spread, w.y);
  }

  vec4 a = u_palette[0];
  vec4 color = vec4(a.rgb * a.a, a.a);
  if (u_count > 1) {
    float x = clamp(field, 0.0, 1.0) * float(u_count - 1);
    int i = min(int(x), u_count - 2);
    float reach = 0.5 * u_softness + fwidth(x);
    float blend = smoothstep(0.5 - reach, 0.5 + reach, x - float(i));
    vec4 from = u_palette[i];
    vec4 to = u_palette[i + 1];
    color = mix(vec4(from.rgb * from.a, from.a), vec4(to.rgb * to.a, to.a), blend);
  }
  color.rgb += (hash(gl_FragCoord.xy) - 0.5) / 255.0 * color.a;
  outColor = color;
}`;

type WarpPattern = "bands" | "cells" | "split";

interface WarpSettings {
  colors: string[];
  pattern: WarpPattern;
  density: number;
  softness: number;
  warp: number;
  turbulence: number;
  scale: number;
  rotation: number;
  speed: number;
}

const PRESETS = {
  tide: {
    colors: ["#04090f", "#1f5f72", "#6fb3c2"], pattern: "bands",
    density: 0.4, softness: 1, warp: 0.8, turbulence: 0.2, scale: 0.6, rotation: -20, speed: 0.5,
  },
  brass: {
    colors: ["#0b0907", "#7a5b2a", "#d9b06a"], pattern: "split",
    density: 0.55, softness: 0.9, warp: 0.8, turbulence: 0.25, scale: 0.6, rotation: 110, speed: 0.5,
  },
  abyss: {
    colors: ["#020308", "#102447", "#3a6ea5", "#020308"], pattern: "bands",
    density: 0.3, softness: 1, warp: 0.9, turbulence: 0.2, scale: 0.5, rotation: 0, speed: 0.4,
  },
  dusk: {
    colors: ["#100a18", "#6d63c9", "#e07a5f"], pattern: "cells",
    density: 0.45, softness: 1, warp: 0.7, turbulence: 0.1, scale: 0.5, rotation: 45, speed: 0.5,
  },
  fog: {
    colors: ["#fafaf9", "#e7e5e4", "#bebbb6", "#fafaf9"], pattern: "bands",
    density: 0.35, softness: 1, warp: 0.8, turbulence: 0.25, scale: 0.55, rotation: 30, speed: 0.3,
  },
} satisfies Record<string, WarpSettings>;

const PATTERNS: Record<WarpPattern, number> = { bands: 0, cells: 1, split: 2 };
const UNIFORMS = ["size", "dpr", "clock", "scale", "turn", "palette", "count", "pattern", "density", "softness", "warp", "turbulence"] as const;
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`;

function unit(value: number) {
  return Number.isFinite(value) ? Math.min(Math.max(value, 0), 1) : 0;
}

function assignRef<T>(ref: Ref<T> | undefined, node: T | null) {
  if (typeof ref === "function") return ref(node);
  if (ref) ref.current = node;
}

function compile(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;

  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      gl.deleteProgram(program);
      return null;
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }

  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  gl.deleteProgram(program);
  return null;
}

function uploadPalette(
  gl: WebGL2RenderingContext,
  uniforms: Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>,
  colors: string[],
  probe: HTMLElement,
  context: CanvasRenderingContext2D,
) {
  const values = new Float32Array(MAX_COLORS * 4);

  for (const [index, color] of colors.entries()) {
    probe.style.color = "";
    probe.style.color = color;
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = getComputedStyle(probe).color;
    context.fillRect(0, 0, 1, 1);
    const pixel = context.getImageData(0, 0, 1, 1).data;
    values.set(pixel, index * 4);
  }

  for (let index = 0; index < values.length; index++) values[index] /= 255;
  gl.uniform4fv(uniforms.palette, values);
  gl.uniform1i(uniforms.count, colors.length);
}

interface WarpGradientProps extends Omit<ComponentProps<"div">, "children">, Partial<WarpSettings> {
  preset?: keyof typeof PRESETS;
  grain?: number;
}

function WarpGradient({
  preset = "tide", grain = 0, colors, pattern, density, softness, warp, turbulence, scale, rotation, speed,
  className, ref, ...props
}: WarpGradientProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const fallback = useRef<HTMLDivElement>(null);
  const [observe, inView] = useInView<HTMLDivElement>({ rootMargin: "100px" });
  const [contextVersion, restoreContext] = useState(0);
  const mergedRef = useMemo(() => (node: HTMLDivElement | null) => {
    observe(node);
    const cleanup = assignRef(ref, node);
    if (cleanup) return () => {
      observe(null);
      cleanup();
    };
  }, [observe, ref]);

  const base = PRESETS[preset];
  const settings = useMemo<WarpSettings>(() => ({
    colors: (colors?.length ? colors : base.colors).slice(0, MAX_COLORS),
    pattern: pattern ?? base.pattern,
    density: density ?? base.density,
    softness: softness ?? base.softness,
    warp: warp ?? base.warp,
    turbulence: turbulence ?? base.turbulence,
    scale: scale ?? base.scale,
    rotation: rotation ?? base.rotation,
    speed: speed ?? base.speed,
  }), [base, colors, pattern, density, softness, warp, turbulence, scale, rotation, speed]);

  const current = useRef(settings);
  const visible = useRef(inView);
  const update = useRef<() => void>(() => {});

  useEffect(() => {
    const canvasElement = canvas.current;
    const fallbackElement = fallback.current;
    const context = canvasElement?.getContext("webgl2", { alpha: true, antialias: false, premultipliedAlpha: true });
    if (!canvasElement || !fallbackElement || !context) return;

    const element = canvasElement;
    const flat = fallbackElement;
    const gl = context;

    const swatch = document.createElement("canvas");
    swatch.width = swatch.height = 1;
    const swatchContext = swatch.getContext("2d", { willReadFrequently: true });
    if (!swatchContext) return;

    const program = compile(gl);
    if (!program) return;
    const buffer = gl.createBuffer();
    if (!buffer) {
      gl.deleteProgram(program);
      return;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.useProgram(program);

    const uniforms = Object.fromEntries(UNIFORMS.map(name => [name, gl.getUniformLocation(program, name === "palette" ? "u_palette[0]" : `u_${name}`)])) as Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;
    const probe = document.createElement("span");
    probe.hidden = true;
    element.after(probe);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let clock = 0;
    let lastFrame: number | undefined;
    let ratio = 1;
    let lost = false;

    function draw() {
      if (lost) return;
      const s = current.current;
      gl.uniform2f(uniforms.size, element.width, element.height);
      gl.uniform1f(uniforms.dpr, ratio);
      gl.uniform1f(uniforms.clock, clock);
      gl.uniform1f(uniforms.scale, unit(s.scale));
      gl.uniform1f(uniforms.turn, s.rotation * Math.PI / 180);
      gl.uniform1i(uniforms.pattern, PATTERNS[s.pattern]);
      gl.uniform1f(uniforms.density, unit(s.density));
      gl.uniform1f(uniforms.softness, unit(s.softness));
      gl.uniform1f(uniforms.warp, unit(s.warp));
      gl.uniform1f(uniforms.turbulence, unit(s.turbulence));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function resize() {
      if (lost) return;
      const width = Math.max(1, element.clientWidth);
      const height = Math.max(1, element.clientHeight);
      ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELS / (width * height)));
      element.width = Math.max(1, Math.round(width * ratio));
      element.height = Math.max(1, Math.round(height * ratio));
      gl.viewport(0, 0, element.width, element.height);
      draw();
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = undefined;
    }

    function loop(now: number) {
      if (lastFrame === undefined || now - lastFrame >= 30) {
        if (lastFrame !== undefined) clock += (now - lastFrame) / 1000 * current.current.speed;
        lastFrame = now;
        draw();
      }
      frame = requestAnimationFrame(loop);
    }

    function syncMotion() {
      if (lost || document.hidden || !visible.current || reducedMotion.matches || current.current.speed === 0) {
        stop();
      } else if (!frame) {
        frame = requestAnimationFrame(loop);
      }
    }

    update.current = () => {
      if (lost) return;
      uploadPalette(gl, uniforms, current.current.colors, probe, swatchContext);
      draw();
      syncMotion();
    };

    function onContextLost(event: Event) {
      event.preventDefault();
      lost = true;
      stop();
      flat.hidden = false;
    }

    function onContextRestored() {
      restoreContext(version => version + 1);
    }

    update.current();
    resize();
    flat.hidden = true;
    const resizer = new ResizeObserver(resize);
    const theme = new MutationObserver(() => update.current());
    resizer.observe(element);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
    document.addEventListener("visibilitychange", syncMotion);
    reducedMotion.addEventListener("change", syncMotion);
    element.addEventListener("webglcontextlost", onContextLost);
    element.addEventListener("webglcontextrestored", onContextRestored);

    return () => {
      stop();
      update.current = () => {};
      resizer.disconnect();
      theme.disconnect();
      document.removeEventListener("visibilitychange", syncMotion);
      reducedMotion.removeEventListener("change", syncMotion);
      element.removeEventListener("webglcontextlost", onContextLost);
      element.removeEventListener("webglcontextrestored", onContextRestored);
      probe.remove();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      flat.hidden = false;
    };
  }, [contextVersion]);

  useEffect(() => {
    current.current = settings;
    visible.current = inView;
    update.current();
  }, [inView, settings]);

  const background = settings.colors.length === 1
    ? settings.colors[0]
    : `linear-gradient(${settings.rotation + 90}deg, ${settings.colors.join(", ")})`;

  return (
    <div
      {...props}
      ref={mergedRef}
      aria-hidden="true"
      data-slot="warp-gradient"
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      <div ref={fallback} data-slot="warp-gradient-fallback" className="absolute inset-0" style={{ background }} />
      <canvas ref={canvas} className="block size-full" />
      {grain > 0 && <div className="absolute inset-0 mix-blend-overlay" style={{ backgroundImage: GRAIN, opacity: unit(grain) }} />}
    </div>
  );
}

export default WarpGradient;
export { WarpGradient, type WarpGradientProps };
