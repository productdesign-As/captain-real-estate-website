"use client";

import { useSyncExternalStore } from "react";

/*
 * Small wrapper around sessionStorage and localStorage, so every component that reads a key updates when it changes.
 * PROTOTYPE: this stands in for real accounts and registrations. See lib/broker.ts and lib/unlock.ts.
 */

type Area = "session" | "local";

const listeners = new Set<() => void>();

function area(name: Area): Storage {
  return name === "session" ? window.sessionStorage : window.localStorage;
}

export function readStored(name: Area, key: string): string | null {
  try {
    return area(name).getItem(key);
  } catch {
    return null;
  }
}

export function writeStored(name: Area, key: string, value: string | null) {
  try {
    if (value === null) area(name).removeItem(key);
    else area(name).setItem(key, value);
  } catch {
    // Storage can be blocked (private windows). The page still works; the choice is just not remembered.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** The stored value, or null on the server and before the page is interactive. */
export function useStored(name: Area, key: string): string | null {
  return useSyncExternalStore(
    subscribe,
    () => readStored(name, key),
    () => null,
  );
}

const noop = () => () => {};

/** False on the server and during the first render, true once the browser has taken over. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
