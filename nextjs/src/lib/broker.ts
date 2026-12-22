"use client";

import { useStored, writeStored } from "./storage";

/*
 * PROTOTYPE: the broker log-in. Nothing is checked; any email and password open the sample account, and the state lasts
 * for this browser tab only. Replace with real authentication: an HTTP-only session cookie read on the server.
 */

const KEY = "cre3-broker";
const KEY_EMAIL = "cre3-broker-email";

/** Fictional sample broker. Remove before launch. */
const SAMPLE_EMAIL = "marcus.whitfield@northlinerealty.ca";

export interface Broker {
  name: string;
  email: string;
}

/** marcus.whitfield@example.com becomes Marcus Whitfield. A real account will supply the name. */
function nameFromEmail(email: string): string {
  const name = email
    .split("@")[0]
    .split(/[._-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
  return name || "Broker";
}

export function useBroker(): Broker | null {
  const on = useStored("session", KEY) === "1";
  const email = useStored("session", KEY_EMAIL) || SAMPLE_EMAIL;
  return on ? { name: nameFromEmail(email), email } : null;
}

export function logInBroker(email?: string) {
  writeStored("session", KEY_EMAIL, email && email.includes("@") ? email : SAMPLE_EMAIL);
  writeStored("session", KEY, "1");
}

export function logOutBroker() {
  writeStored("session", KEY, null);
  writeStored("session", KEY_EMAIL, null);
}
