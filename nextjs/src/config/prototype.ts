/**
 * Review aids that must not reach the public website: the hero layout switches and the sample log-in buttons.
 * Turn them off with NEXT_PUBLIC_PROTOTYPE_TOOLS=off. Once the hero layouts are chosen, set the defaults below
 * and delete the layouts, switches and CSS that are no longer used (docs/remove-before-launch.md).
 */
export const PROTOTYPE_TOOLS = process.env.NEXT_PUBLIC_PROTOTYPE_TOOLS !== "off";

export type HomeHeroLayout = "split" | "full";
export type ProjectHeroLayout = "1" | "2" | "3";

export const DEFAULT_HOME_HERO: HomeHeroLayout = "split";
export const DEFAULT_PROJECT_HERO: ProjectHeroLayout = "1";
