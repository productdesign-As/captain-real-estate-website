"use client";

import { useEffect } from "react";

/**
 * Opening the homepage at a section (/#projects, from another page) goes straight there and then clears the address,
 * so a refresh starts at the top.
 */
export function HomeArrival() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    // The start-up script turned scroll restoration off for a refresh. Turn it back on so Back works as usual.
    const restore = () => setTimeout(() => (window.history.scrollRestoration = "auto"), 0);
    if (document.readyState === "complete") restore();
    else window.addEventListener("load", restore, { once: true });
    return () => window.removeEventListener("load", restore);
  }, []);

  return null;
}
