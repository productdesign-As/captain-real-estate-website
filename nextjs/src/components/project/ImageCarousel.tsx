"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import type { GalleryImage } from "@/content/projects";
import { useReveal } from "@/hooks/useReveal";

interface ImageCarouselProps {
  label: string;
  images: GalleryImage[];
  sizes: string;
}

const SWIPE = 40;

/** Cross-fading images with arrows, a counter and dots. Arrow keys and swipes work too. */
export function ImageCarousel({ label, images, sizes }: ImageCarouselProps) {
  const ref = useReveal<HTMLDivElement>();
  const [current, setCurrent] = useState(0);
  const swipeStart = useRef<number | null>(null);
  const move = (by: number) => setCurrent((index) => (index + by + images.length) % images.length);

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }

  function onPointerUp(event: PointerEvent) {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (start !== null && Math.abs(event.clientX - start) > SWIPE) move(event.clientX < start ? 1 : -1);
  }

  return (
    <div
      ref={ref}
      className="p-carousel rv"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={(event) => (swipeStart.current = event.clientX)}
      onPointerUp={onPointerUp}
    >
      {images.map((image, index) => (
        <div
          key={image.name}
          className={index === current ? "p-slide is-on" : "p-slide"}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${images.length}`}
          aria-hidden={index !== current}
        >
          <Photo
            eager={index === 0}
            src={image.src}
            width={1400}
            height={934}
            sizes={sizes}
            alt={image.alt}
          />
        </div>
      ))}
      <div className="p-car-ctrl">
        <button className="p-car-btn" type="button" aria-label="Previous image" onClick={() => move(-1)}>
          <Icon name="chevron_left" />
        </button>
        <span className="p-car-count" aria-live="polite">
          {current + 1} / {images.length}
        </span>
        <button className="p-car-btn" type="button" aria-label="Next image" onClick={() => move(1)}>
          <Icon name="chevron_right" />
        </button>
      </div>
      <div className="p-car-dots">
        {images.map((image, index) => (
          <button
            key={image.name}
            type="button"
            aria-label={`Show image ${index + 1}`}
            aria-current={index === current ? "true" : undefined}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
}
