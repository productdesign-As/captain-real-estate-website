"use client";

import { useEffect, useRef } from "react";
import { onScrollFrame, prefersReducedMotion, requestScrollFrame } from "@/lib/scroll-frame";

/*
 * Scroll-linked reveal, matched to the Captain Advisory site. A block starts 32px low and transparent; opacity and rise
 * follow the scroll position; it is fully in by the time its top is about 60% up the screen, and then it stays in.
 * Neighbouring blocks start 30px apart (four steps at most). Elements need the class "rv" (styles/home.css).
 */

interface Block {
  element: HTMLElement;
  offset: number;
  progress: number;
}

const blocks = new Set<Block>();
let stop: (() => void) | null = null;

function update() {
  if (!blocks.size) return;
  const height = window.innerHeight;
  const start = height * 0.96;
  const length = height * 0.32;
  const atEnd = window.scrollY + height >= document.documentElement.scrollHeight - 4;
  const calm = prefersReducedMotion();

  // Read every position first, then write, so the browser lays the page out once.
  const next = [...blocks].map((block) => {
    if (atEnd || calm) return { block, progress: 1 };
    const top = block.element.getBoundingClientRect().top;
    return { block, progress: Math.min(Math.max((start - block.offset - top) / length, 0), 1) };
  });

  for (const { block, progress } of next) {
    const rounded = Math.round(progress * 500) / 500;
    if (rounded === block.progress) continue;
    block.progress = rounded;
    const eased = 1 - (1 - rounded) * (1 - rounded);
    const { style } = block.element;
    if (eased > 0.99) {
      style.opacity = "1";
      style.transform = "none";
      blocks.delete(block);
    } else {
      style.opacity = eased.toFixed(3);
      style.transform = `translate3d(0,${((1 - eased) * 32).toFixed(1)}px,0)`;
    }
  }
}

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const siblings = [...(element.parentElement?.children ?? [])].filter((child) =>
      child.classList.contains("rv"),
    );
    const offset = Math.min(Math.max(siblings.indexOf(element), 0), 3) * 30;
    const block: Block = { element, offset, progress: -1 };
    blocks.add(block);
    if (!stop) stop = onScrollFrame(update);
    requestScrollFrame();
    return () => {
      blocks.delete(block);
      if (!blocks.size && stop) {
        stop();
        stop = null;
      }
    };
  }, []);

  return ref;
}
