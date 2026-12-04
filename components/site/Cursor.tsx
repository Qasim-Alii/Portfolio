"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

import { useFinePointer, useReducedMotion } from "@/lib/hooks";

/**
 * Contextual cursor label. The native cursor is never hidden; elements with
 * `data-cursor="Label"` show a small pill that follows the pointer, telling
 * the visitor what a click will do. Mouse/trackpad only.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 600, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 600, damping: 40, mass: 0.4 });
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!fine) return;
    let lastX = -200;
    let lastY = -200;
    let frame = 0;

    const resolve = (target: Element | null) => {
      const el = target?.closest?.("[data-cursor]");
      const next = el?.getAttribute("data-cursor") ?? null;
      setLabel((prev) => (prev === next ? prev : next));
    };
    const onMove = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      x.set(lastX);
      y.set(lastY);
      resolve(e.target as Element | null);
    };
    // Content moves under a still pointer while scrolling: re-check what's below it.
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => resolve(document.elementFromPoint(lastX, lastY)));
    };
    const onLeave = () => setLabel(null);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [fine, x, y]);

  if (!fine) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90]"
      style={reduce ? { x, y } : { x: sx, y: sy }}
    >
      <div className="translate-x-4 translate-y-4">
        <AnimatePresence>
          {label && (
            <motion.div
              key="cursor-label"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="origin-top-left whitespace-nowrap rounded-full bg-signal px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-ink"
            >
              {label} ↗
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
