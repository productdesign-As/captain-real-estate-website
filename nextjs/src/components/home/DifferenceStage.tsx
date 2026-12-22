"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Photo } from "@/components/ui/Photo";
import { useParallax } from "@/hooks/useParallax";
import { useReveal } from "@/hooks/useReveal";

export interface Pillar {
  title: string;
  text: string;
  image: string;
  alt: string;
}

/**
 * The Captain Difference: one pillar open at a time, each with its own photo.
 *
 * Desktop: scrolling steps through the pillars. The section holds in place while each stretch of scroll (45% of the
 * window height) opens the next one; after the fourth the page moves on. In short windows only the list and photo hold.
 * Clicking a title scrolls to its step. Tablet, phone and reduced motion: a plain accordion.
 */
export function DifferenceStage({ pillars, children }: { pillars: Pillar[]; children: ReactNode }) {
  const [current, setCurrent] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const columns = useRef<HTMLDivElement>(null);
  const media = useReveal<HTMLDivElement>();
  const goToStep = useRef<(index: number) => void>(() => {});
  useParallax(media, "clip");

  useEffect(() => {
    const trackEl = track.current;
    const stageEl = stage.current;
    const columnsEl = columns.current;
    if (!trackEl || !stageEl || !columnsEl) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const last = pillars.length - 1;
    let pinned = false;
    let top = 0;
    let step = 0;
    let offset = 0;
    let lockedUntil = 0;
    let queued = false;
    let measuredHeight = 0;
    let timer: ReturnType<typeof setTimeout>;

    const update = () => {
      queued = false;
      if (!pinned || Date.now() < lockedUntil) return;
      const travelled = (top - trackEl.getBoundingClientRect().top - offset) / step;
      setCurrent(Math.min(last, Math.max(0, Math.floor(travelled))));
    };

    const measure = () => {
      trackEl.classList.remove("is-pinned", "pin-all", "pin-list");
      pinned = false;
      measuredHeight = columnsEl.offsetHeight;
      if (!desktop.matches || reduced.matches) return;
      const header = document.querySelector<HTMLElement>(".hdr")?.offsetHeight ?? 64;
      const height = window.innerHeight;
      const room = height - header - 48;
      const stageHeight = stageEl.offsetHeight;
      let held: number;
      if (stageHeight <= room) {
        trackEl.classList.add("pin-all");
        held = stageHeight;
        offset = 0;
      } else if (columnsEl.offsetHeight <= room) {
        trackEl.classList.add("pin-list");
        held = columnsEl.offsetHeight;
        offset = columnsEl.offsetTop - stageEl.offsetTop;
      } else {
        return;
      }
      top = Math.round(Math.max(header + 24, (height - held) / 2 + header / 2));
      step = Math.round(height * 0.45);
      trackEl.style.setProperty("--diff-h", `${stageHeight}px`);
      trackEl.style.setProperty("--diff-top", `${top}px`);
      trackEl.style.setProperty("--diff-step", `${step}px`);
      trackEl.classList.add("is-pinned");
      pinned = true;
      update();
    };

    // Descriptions take a moment to open and close, so later measurements wait for them to settle.
    const measureSoon = () => {
      clearTimeout(timer);
      timer = setTimeout(measure, 350);
    };
    const onScroll = () => {
      if (!pinned || queued) return;
      queued = true;
      requestAnimationFrame(update);
    };

    goToStep.current = (index) => {
      if (!pinned) return;
      lockedUntil = Date.now() + 1000;
      const start = window.scrollY + trackEl.getBoundingClientRect().top + offset - top;
      window.scrollTo({ top: start + index * step + Math.round(step * 0.5), behavior: "smooth" });
    };

    measure();
    document.fonts?.ready.then(measureSoon);
    const observer = new ResizeObserver(() => {
      if (Math.abs(columnsEl.offsetHeight - measuredHeight) > 80) measureSoon();
    });
    observer.observe(columnsEl);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measureSoon);
    reduced.addEventListener("change", measure);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measureSoon);
      reduced.removeEventListener("change", measure);
    };
  }, [pillars.length]);

  function open(index: number) {
    if (index === current) return;
    setCurrent(index);
    goToStep.current(index);
  }

  return (
    <div className="diff-track" ref={track}>
      <div className="diff-stage" ref={stage}>
        {children}
        <div className="diff" ref={columns}>
          <Reveal className="acc">
            {pillars.map((pillar, index) => {
              const isOpen = index === current;
              return (
                <div key={pillar.title} className={isOpen ? "acc-item is-open" : "acc-item"}>
                  <h3>
                    <button
                      type="button"
                      className="acc-btn"
                      id={`pillar-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`pillar-panel-${index}`}
                      onClick={() => open(index)}
                    >
                      {pillar.title}
                    </button>
                  </h3>
                  <div
                    className="acc-panel"
                    id={`pillar-panel-${index}`}
                    role="region"
                    aria-labelledby={`pillar-${index}`}
                  >
                    <div>
                      <p>{pillar.text}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
          <div className="diff-media rv" ref={media}>
            {pillars.map((pillar, index) => (
              <Photo
                key={pillar.image}
                className={index === current ? "is-on" : undefined}
                aria-hidden={index === current ? undefined : true}
                src={pillar.image}
                width={1280}
                height={960}
                sizes="(max-width:1023px) 92vw, 46vw"
                alt={pillar.alt}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
