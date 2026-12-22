"use client";

import { useEffect, useRef } from "react";

/*
 * The Metal Button's silver outline, drawn on three canvases (outline, glow, wide glow).
 * One light travels the outline (7 seconds a loop, 2.4 on hover) with a dimmer light opposite. The glow hugs the
 * outline, trails the light and slowly brightens and dims. On hover the light glides to the point nearest the cursor.
 * Reduced motion: a still outline with a steady glow. Put it as the first child of an element with the class "metal-btn".
 */

const PAD = 16;
const LOOP = 7;
const LOOP_HOVER = 2.4;

type Point = readonly [number, number];

interface Runner {
  draw: (pulse: number) => void;
  points: Point[];
  position: number;
  clock: number;
  hover: boolean;
  target: number | null;
}

/** Points along the rounded outline, evenly spaced, clockwise from the top left. */
function outline(width: number, height: number, cornerRadius: number) {
  const inset = 0.75;
  const w = width - 1.5;
  const h = height - 1.5;
  const r = Math.max(0, Math.min(cornerRadius - inset, h / 2));
  const across = w - 2 * r;
  const down = h - 2 * r;
  const quarter = (Math.PI * r) / 2;
  const length = 2 * across + 2 * down + 4 * quarter;

  const arc =
    (cx: number, cy: number, from: number) =>
    (s: number): Point => {
      const angle = from + s / (r || 1);
      return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
    };
  const left = inset;
  const top = inset;
  const right = inset + w;
  const bottom = inset + h;
  const segments: [number, (s: number) => Point][] = [
    [across, (s) => [left + r + s, top]],
    [quarter, arc(right - r, top + r, -Math.PI / 2)],
    [down, (s) => [right, top + r + s]],
    [quarter, arc(right - r, bottom - r, 0)],
    [across, (s) => [right - r - s, bottom]],
    [quarter, arc(left + r, bottom - r, Math.PI / 2)],
    [down, (s) => [left, bottom - r - s]],
    [quarter, arc(left + r, top + r, Math.PI)],
  ];

  const count = Math.max(240, Math.round(length * 1.5));
  const points: Point[] = [];
  for (let i = 0; i < count; i++) {
    let s = (i / count) * length;
    let k = 0;
    while (k < segments.length - 1 && s > segments[k][0]) s -= segments[k++][0];
    const [x, y] = segments[k][1](Math.min(s, segments[k][0]));
    points.push([x + PAD, y + PAD]);
  }
  return { points, length };
}

/** Signed distance between two positions on the loop, from -0.5 to 0.5. */
const distance = (a: number, b: number) => ((((a - b) % 1) + 1.5) % 1) - 0.5;
const bell = (d: number, spread: number) => Math.exp(-(d * d) / (2 * spread * spread));

function pulseAt(time: number) {
  const wave = 0.6 * Math.sin((time * 2 * Math.PI) / 3.2) + 0.4 * Math.sin((time * 2 * Math.PI) / 1.9 + 1.3);
  return 0.3 + 0.7 * (wave * 0.5 + 0.5);
}

function prepare(canvas: HTMLCanvasElement, width: number, height: number) {
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = (width + 2 * PAD) * ratio;
  canvas.height = (height + 2 * PAD) * ratio;
  canvas.style.width = `${width + 2 * PAD}px`;
  canvas.style.height = `${height + 2 * PAD}px`;
  const context = canvas.getContext("2d");
  context?.scale(ratio, ratio);
  if (context) context.lineCap = context.lineJoin = "round";
  return context;
}

const runners = new Set<Runner>();
let frame = 0;
let last = 0;

function tick(now: number) {
  const seconds = Math.min(64, now - last) / 1000;
  last = now;
  runners.forEach((runner) => {
    runner.clock += seconds;
    if (runner.target !== null) {
      runner.position += distance(runner.target, runner.position) * Math.min(1, seconds * 6);
    } else {
      runner.position += seconds / (runner.hover ? LOOP_HOVER : LOOP);
    }
    runner.position = ((runner.position % 1) + 1) % 1;
    runner.draw(pulseAt(runner.clock));
  });
  frame = requestAnimationFrame(tick);
}

function start(runner: Runner) {
  runners.add(runner);
  if (!frame) {
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
}

function stop(runner: Runner) {
  runners.delete(runner);
  if (!runners.size && frame) {
    cancelAnimationFrame(frame);
    frame = 0;
  }
}

export function MetalOutline() {
  const wideRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLCanvasElement>(null);
  const ringRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wideCanvas = wideRef.current;
    const glowCanvas = glowRef.current;
    const ringCanvas = ringRef.current;
    const button = ringCanvas?.parentElement;
    if (!wideCanvas || !glowCanvas || !ringCanvas || !button) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const runner: Runner = {
      draw: () => {},
      points: [],
      position: Math.random(),
      clock: Math.random() * 4,
      hover: false,
      target: null,
    };

    const build = () => {
      const width = button.offsetWidth;
      const height = button.offsetHeight;
      stop(runner);
      if (!width || !height) return;
      const radius = parseFloat(getComputedStyle(button).borderTopLeftRadius) || 8;
      const { points, length } = outline(width, height, radius);
      const ring = prepare(ringCanvas, width, height);
      const glow = prepare(glowCanvas, width, height);
      const wide = prepare(wideCanvas, width, height);
      if (!ring || !glow || !wide) return;
      const w = width + 2 * PAD;
      const h = height + 2 * PAD;
      const spread = Math.min(30, length * 0.09) / length;
      runner.points = points;

      runner.draw = (pulse) => {
        ring.clearRect(0, 0, w, h);
        glow.clearRect(0, 0, w, h);
        wide.clearRect(0, 0, w, h);
        ring.lineWidth = 1.5;
        glow.lineWidth = 2.2;
        for (let i = 0; i < points.length; i++) {
          const u = i / points.length;
          const from = points[i];
          const to = points[(i + 1) % points.length];
          const d = distance(u, runner.position);
          const light = Math.max(
            bell(d, spread) * (0.8 + 0.2 * pulse),
            0.55 * bell(distance(u, runner.position + 0.5), spread),
          );
          const value = Math.min(1, 0.5 + 0.1 * Math.sin((u - runner.position) * Math.PI * 4) + light * 0.55);
          const shade = Math.round(110 + value * 145);
          ring.strokeStyle = `rgb(${shade},${shade + 2},${Math.min(255, shade + 6)})`;
          ring.beginPath();
          ring.moveTo(from[0], from[1]);
          ring.lineTo(to[0], to[1]);
          ring.stroke();

          const trail = d < 0 ? bell(d, spread * 1.7) : bell(d, spread * 0.6);
          const alpha = trail * trail * 0.95 * pulse;
          if (alpha > 0.01) {
            glow.strokeStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
            glow.beginPath();
            glow.moveTo(from[0], from[1]);
            glow.lineTo(to[0], to[1]);
            glow.stroke();
          }
        }
        wide.drawImage(glowCanvas, 0, 0, w, h);
      };

      if (reduced.matches) {
        runner.position = 0.12;
        runner.draw(0.8);
      } else {
        runner.draw(pulseAt(runner.clock));
        start(runner);
      }
    };

    const enter = () => {
      runner.hover = true;
    };
    const move = (event: PointerEvent) => {
      const box = button.getBoundingClientRect();
      const x = event.clientX - box.left + PAD;
      const y = event.clientY - box.top + PAD;
      let best = 0;
      let nearest = Infinity;
      for (let i = 0; i < runner.points.length; i += 2) {
        const d = (runner.points[i][0] - x) ** 2 + (runner.points[i][1] - y) ** 2;
        if (d < nearest) {
          nearest = d;
          best = i;
        }
      }
      runner.target = runner.points.length ? best / runner.points.length : null;
    };
    const leave = () => {
      runner.hover = false;
      runner.target = null;
    };

    // Rebuilds when fonts load, the layout changes or the phone menu opens.
    const observer = new ResizeObserver(build);
    observer.observe(button, { box: "border-box" });
    reduced.addEventListener("change", build);
    button.addEventListener("pointerenter", enter);
    button.addEventListener("pointermove", move);
    button.addEventListener("pointerleave", leave);
    return () => {
      stop(runner);
      observer.disconnect();
      reduced.removeEventListener("change", build);
      button.removeEventListener("pointerenter", enter);
      button.removeEventListener("pointermove", move);
      button.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <canvas ref={wideRef} className="mb-glow2" width={0} height={0} aria-hidden="true" />
      <canvas ref={glowRef} className="mb-glow1" width={0} height={0} aria-hidden="true" />
      <canvas ref={ringRef} className="mb-ring" width={0} height={0} aria-hidden="true" />
    </>
  );
}
