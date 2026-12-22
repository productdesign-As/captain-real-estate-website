"use client";

import { useEffect } from "react";
import { Segmented } from "@/components/ui/Segmented";
import { DEFAULT_HOME_HERO, type HomeHeroLayout } from "@/config/prototype";
import { useStored, writeStored } from "@/lib/storage";

const KEY = "cre3-hero";

/** REVIEW ONLY: compares the two homepage hero layouts. The CSS reads data-hero on <html>. */
export function HeroLayoutSwitch() {
  const stored = useStored("local", KEY);
  const layout: HomeHeroLayout = stored === "split" || stored === "full" ? stored : DEFAULT_HOME_HERO;

  useEffect(() => {
    document.documentElement.setAttribute("data-hero", layout);
  }, [layout]);

  return (
    <div className="review">
      <span className="label" id="hero-switch">
        Review: Hero
      </span>
      <Segmented
        labelledBy="hero-switch"
        value={layout}
        onChange={(value) => writeStored("local", KEY, value)}
        options={[
          { value: "split", label: "Split" },
          { value: "full", label: "Full Width" },
        ]}
      />
    </div>
  );
}
