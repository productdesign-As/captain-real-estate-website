"use client";

import { prefersReducedMotion } from "./scroll-frame";

/** Scrolls to a section on this page and moves keyboard focus to it. */
export function scrollToSection(id: string) {
  const behavior: ScrollBehavior = prefersReducedMotion() ? "instant" : "smooth";
  if (id === "top") {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior, block: "start" });
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}
