"use client";

import { useEffect, type RefObject } from "react";
import { onScrollFrame, prefersReducedMotion } from "@/lib/scroll-frame";

/*
 * Image drift.
 * "hero": the photo moves slower than the page (screens 960px and wider).
 * "clip": the frame opens from a slightly inset shape and its photos drift inside it.
 */
export function useParallax(ref: RefObject<HTMLElement | null>, kind: "hero" | "clip") {
  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    const wide = window.matchMedia("(min-width: 960px)");
    const images = () => frame.querySelectorAll<HTMLElement>("img");

    const clear = () => {
      frame.style.clipPath = "";
      if (kind === "hero") frame.style.transform = "";
      else images().forEach((image) => (image.style.transform = ""));
    };

    const update = () => {
      if (prefersReducedMotion() || (kind === "hero" && !wide.matches)) return clear();
      const height = window.innerHeight;
      const box = frame.getBoundingClientRect();
      if (box.bottom < -300 || box.top > height + 300) return;
      const position = (box.top + box.height / 2 - height / 2) / (height / 2 + box.height / 2);
      const progress = Math.max(-1, Math.min(1, position));

      if (kind === "hero") {
        frame.style.transform = `translate3d(0,${(Math.max(0, -progress) * 44).toFixed(1)}px,0) scale(1.06)`;
        return;
      }

      const travel = Math.min(40, box.height * 0.045);
      const transform = `translate3d(0,${(progress * travel).toFixed(1)}px,0) scale(1.1)`;
      images().forEach((image) => (image.style.transform = transform));

      const opened = Math.max(0, Math.min(1, (height - box.top) / (height * 0.6)));
      const inset = (1 - opened) ** 3;
      const radius = getComputedStyle(frame).borderTopLeftRadius || "0px";
      frame.style.clipPath =
        inset < 0.002 ? "" : `inset(${(inset * 10).toFixed(2)}% ${(inset * 7).toFixed(2)}% round ${radius})`;
    };

    const stop = onScrollFrame(update);
    return () => {
      stop();
      clear();
    };
  }, [ref, kind]);
}
