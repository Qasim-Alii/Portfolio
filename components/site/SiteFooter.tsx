"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";
import { ArrowUp } from "lucide-react";

import { site } from "@/data/site";
import { scrollToTarget, useLenis } from "@/components/providers/SmoothScroll";
import { Container } from "./Container";
import { LocalTime } from "./LocalTime";

export function SiteFooter() {
  const ref = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["45%", "0%"]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-paper/10">
      <Container className="flex flex-col gap-5 py-8 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-mute md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>
          Karachi — <LocalTime />
        </span>
        <span>Built with Next.js &amp; Framer Motion</span>
        <button
          type="button"
          onClick={() => scrollToTarget(lenis, 0)}
          className="group inline-flex items-center gap-2 text-paper-dim transition-colors hover:text-signal"
        >
          Back to top
          <ArrowUp size={14} className="transition-transform duration-500 ease-expo group-hover:-translate-y-1" />
        </button>
      </Container>
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y }}
        className="text-outline select-none whitespace-nowrap px-3 text-center font-display text-[21vw] font-semibold leading-[0.74] tracking-[-0.065em]"
      >
        QASIM ALI
      </motion.div>
    </footer>
  );
}
