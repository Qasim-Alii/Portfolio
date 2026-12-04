"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  useInView,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";

import { EASE_OUT } from "@/lib/motion";

/** Counts from 0 to `to` when scrolled into view. Writes to the DOM directly (no re-renders). */
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.textContent = `${to}${suffix}`;
      return;
    }
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: EASE_OUT,
      onUpdate: (v) => {
        el.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix, reduce]);

  return (
    <>
      <span className="sr-only">{`${to}${suffix}`}</span>
      <span ref={ref} aria-hidden className="tabular-nums">
        0{suffix}
      </span>
    </>
  );
}
