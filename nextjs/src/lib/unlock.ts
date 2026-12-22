"use client";

import { useStored, writeStored } from "./storage";

/*
 * PROTOTYPE: registering for a project opens its documents in this browser tab. This only hides the list on screen.
 * On the real site the server must check the registration or broker session before it hands over any file.
 */

const key = (slug: string) => `cre3-unlock-${slug}`;

export function useUnlocked(slug: string): boolean {
  return useStored("session", key(slug)) === "1";
}

export function unlockProject(slug: string) {
  writeStored("session", key(slug), "1");
}
