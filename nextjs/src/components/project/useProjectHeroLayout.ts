"use client";

import { DEFAULT_PROJECT_HERO, PROTOTYPE_TOOLS, type ProjectHeroLayout } from "@/config/prototype";
import { useStored, writeStored } from "@/lib/storage";

const KEY = "cre3-phero";
const layouts: readonly string[] = ["1", "2", "3"];

/** REVIEW ONLY: the project hero layout, remembered in this browser. */
export function useProjectHeroLayout() {
  const stored = useStored("local", KEY);
  const layout =
    PROTOTYPE_TOOLS && stored && layouts.includes(stored)
      ? (stored as ProjectHeroLayout)
      : DEFAULT_PROJECT_HERO;
  return [layout, (next: ProjectHeroLayout) => writeStored("local", KEY, next)] as const;
}
