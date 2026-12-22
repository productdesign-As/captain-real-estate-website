"use client";

import { useRef } from "react";
import { Photo } from "@/components/ui/Photo";
import { useParallax } from "@/hooks/useParallax";

export function HeroPhoto({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useParallax(ref, "hero");
  return (
    <div className="hero-media">
      <div className="hero-pic" ref={ref}>
        <Photo eager src={src} width={1400} height={934} sizes="92vw" alt={alt} />
      </div>
    </div>
  );
}
