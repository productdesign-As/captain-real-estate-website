"use client";

/*
 * One scroll handler for the whole site. Scroll, resize and load events are collected into a single animation frame,
 * and every subscriber (header, reveals, image drift) runs in that frame.
 */

const subscribers = new Set<() => void>();
let queued = false;

function run() {
  queued = false;
  subscribers.forEach((subscriber) => subscriber());
}

export function requestScrollFrame() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(run);
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)");

export const prefersReducedMotion = () => reducedMotion().matches;

function connect() {
  window.addEventListener("scroll", requestScrollFrame, { passive: true });
  window.addEventListener("resize", requestScrollFrame);
  window.addEventListener("load", requestScrollFrame);
  reducedMotion().addEventListener("change", requestScrollFrame);
}

function disconnect() {
  window.removeEventListener("scroll", requestScrollFrame);
  window.removeEventListener("resize", requestScrollFrame);
  window.removeEventListener("load", requestScrollFrame);
  reducedMotion().removeEventListener("change", requestScrollFrame);
}

/** Runs the callback in the next frame, then on every scroll or resize. Returns the clean-up function. */
export function onScrollFrame(callback: () => void): () => void {
  if (subscribers.size === 0) connect();
  subscribers.add(callback);
  requestScrollFrame();
  return () => {
    subscribers.delete(callback);
    if (subscribers.size === 0) disconnect();
  };
}
