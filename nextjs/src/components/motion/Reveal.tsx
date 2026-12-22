"use client";

import type { ElementType, HTMLAttributes } from "react";
import { useReveal } from "@/hooks/useReveal";

interface RevealProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
}

/** A block that fades and rises into place as it scrolls into view. */
export function Reveal({ as: Tag = "div", className, ...props }: RevealProps) {
  const ref = useReveal<HTMLElement>();
  return <Tag ref={ref} className={className ? `${className} rv` : "rv"} {...props} />;
}
