"use client";

import { useEffect, useState } from "react";

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);
  return matches;
}

/**
 * Hydration-safe reduced-motion flag: false on the server and the first client
 * render, then the real preference. (framer's own hook reads the preference
 * during the first render, which makes server and client markup differ.)
 */
export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

/** True only for devices with a precise pointer that can hover (mouse / trackpad). */
export const useFinePointer = () =>
  useMediaQuery("(hover: hover) and (pointer: fine)");
