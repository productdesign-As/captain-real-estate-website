"use client";

import { useEffect, useRef } from "react";

/*
 * Background glow on every page (styles in styles/home.css). Scrolling feeds it energy from 0 to 1 based on how fast
 * the page moves. Energy rises quickly, holds a moment after scrolling stops, then fades slowly, so the glow swells while
 * people scroll and settles while they read. The loop runs only while there is energy. Reduced motion: still, at rest.
 */
export function BackgroundGlow() {
  const fieldRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const field = fieldRef.current;
    const core = coreRef.current;
    if (!field || !core) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tokens = getComputedStyle(document.documentElement);
    const token = (name: string, fallback: number) => {
      const value = parseFloat(tokens.getPropertyValue(name));
      return Number.isNaN(value) ? fallback : value;
    };
    const from = token("--glow-from", 1.15);
    const to = token("--glow-to", 1.7);
    const rise = token("--m-glow-rise", 700);
    const hold = token("--m-glow-hold", 300);
    const fade = token("--m-glow-fade", 2800);

    let energy = 0;
    let speed = 0;
    let y = window.scrollY;
    let lastTime = 0;
    let movedAt = 0;
    let frame = 0;

    const paint = () => {
      const eased = energy * energy * (3 - 2 * energy);
      field.style.transform = `scale(${(from + (to - from) * eased).toFixed(4)})`;
      core.style.opacity = eased.toFixed(3);
    };

    const step = (time: number) => {
      const elapsed = lastTime ? Math.min(time - lastTime, 64) : 16;
      lastTime = time;
      const moved = Math.abs(window.scrollY - y);
      y = window.scrollY;
      if (moved > 0.5) movedAt = time;
      speed += (moved / elapsed - speed) * (1 - Math.exp(-elapsed / 120));
      const holding = time - movedAt < hold;
      const aim = holding ? Math.max(0.45, Math.min(1, 0.45 + speed / 1.6)) : 0;
      if (aim > energy) energy += (aim - energy) * (1 - Math.exp(-elapsed / rise));
      else if (!holding) energy += (aim - energy) * (1 - Math.exp(-elapsed / fade));
      if (energy < 0.002 && !holding && speed < 0.002) {
        energy = speed = frame = lastTime = 0;
        paint();
        return;
      }
      paint();
      frame = requestAnimationFrame(step);
    };

    const kick = () => {
      if (reduced.matches) {
        cancelAnimationFrame(frame);
        energy = speed = frame = lastTime = 0;
        y = window.scrollY;
        paint();
      } else if (!frame) {
        frame = requestAnimationFrame(step);
      }
    };

    paint();
    window.addEventListener("scroll", kick, { passive: true });
    reduced.addEventListener("change", kick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", kick);
      reduced.removeEventListener("change", kick);
    };
  }, []);

  return (
    <div className="glow" aria-hidden="true">
      <div className="glow-field" ref={fieldRef}>
        <div className="glow-breathe">
          <div className="glow-core" ref={coreRef} />
        </div>
      </div>
    </div>
  );
}
