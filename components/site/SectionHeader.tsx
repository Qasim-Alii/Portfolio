"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";

import { cn } from "@/lib/utils";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Section divider: a hairline draws across, and a "signal" packet travels it
 * once before resting at the end — the site's recurring data-flow motif.
 */
export function SignalDivider({
  index,
  label,
  className,
}: {
  index: string;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const reduce = useReducedMotion();

  return (
    <div
      ref={ref}
      className={cn(
        "flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute",
        className
      )}
    >
      <span className="text-signal">{index}</span>
      <span className="text-paper-dim">{label}</span>
      <div className="relative h-px flex-1 overflow-hidden">
        <motion.div
          className="absolute inset-0 origin-left bg-paper/15"
          initial={reduce ? false : { scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : undefined}
          transition={{ duration: 1.4, ease: EASE_OUT }}
        />
        {!reduce && (
          <motion.div
            className="absolute inset-0"
            initial={{ x: "-100%" }}
            animate={inView ? { x: "0%" } : undefined}
            transition={{ duration: 1.8, ease: EASE_IN_OUT, delay: 0.15 }}
          >
            <span className="absolute right-0 top-0 h-px w-20 bg-gradient-to-r from-transparent to-signal" />
          </motion.div>
        )}
      </div>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-signal" />
    </div>
  );
}

export function SectionHeader({
  index,
  label,
  title,
  intro,
  className,
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <header className={cn("mb-16 md:mb-24", className)}>
      <SignalDivider index={index} label={label} />
      <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:items-end">
        <SplitReveal
          as="h2"
          text={title}
          className="font-display text-[clamp(2.6rem,6.4vw,6rem)] font-medium leading-[0.94] tracking-[-0.045em] lg:col-span-8"
        />
        {intro && (
          <Reveal delay={0.15} className="lg:col-span-4">
            <p className="max-w-md text-base leading-relaxed text-paper-dim md:text-lg">
              {intro}
            </p>
          </Reveal>
        )}
      </div>
    </header>
  );
}
