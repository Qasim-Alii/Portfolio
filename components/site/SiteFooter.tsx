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
        className="select-none px-[4vw] pb-[3vw] pt-[2vw]"
      >
        <Wordmark />
      </motion.div>
    </footer>
  );
}

/**
 * "QASIM ALI" drawn as a geometric line wordmark: 180-unit cap height,
 * 30-unit strokes, a Q ring broken by a signal-green diagonal tail,
 * a signal-green dot on the final I and a crossbar-less A. The letters are
 * hollow, traced by a 1.5px outline; only the
 * signal-green accents are solid. Letter gaps are set optically, not evenly:
 * tighter beside the A's diagonals and the L's open side.
 */
function Wordmark() {
  // Λ-style A, 200 wide, translated to each position.
  const a = "M0 180 L82 0 H118 L200 180 H167.1 L100 32.7 L32.9 180 Z";
  return (
    <svg viewBox="0 0 1489 205" className="block h-auto w-full">
      <g fill="none" stroke="rgba(237, 237, 232, 0.28)" strokeWidth={1.5} vectorEffect="non-scaling-stroke">
        {/* Q: ring with a gap at lower right */}
        <path
          d="M117.81 175.6 A90 90 0 1 1 175.6 117.81 L147.06 108.54 A60 60 0 1 0 108.54 147.06 Z"
          vectorEffect="non-scaling-stroke"
        />
        {/* A */}
        <path d={a} transform="translate(228 0)" vectorEffect="non-scaling-stroke" />
        {/* S */}
        <path
          d="M150 0 H52.5 A52.5 52.5 0 0 0 52.5 105 H97.5 A22.5 22.5 0 0 1 97.5 150 H0 V180 H97.5 A52.5 52.5 0 0 0 97.5 75 H52.5 A22.5 22.5 0 0 1 52.5 30 H150 Z"
          transform="translate(466 0)"
          vectorEffect="non-scaling-stroke"
        />
        {/* I */}
        <rect x={666} y={0} width={30} height={180} vectorEffect="non-scaling-stroke" />
        {/* M */}
        <path
          d="M0 180 V0 H33 L105 121.2 L177 0 H210 V180 H180 V53.7 L105 180 L30 53.7 V180 Z"
          transform="translate(754 0)"
          vectorEffect="non-scaling-stroke"
        />
        {/* A */}
        <path d={a} transform="translate(1069 0)" vectorEffect="non-scaling-stroke" />
        {/* L */}
        <path d="M0 0 H30 V150 H120 V180 H0 Z" transform="translate(1307 0)" vectorEffect="non-scaling-stroke" />
        {/* I, shortened to carry the signal-green dot */}
        <rect x={1459} y={54} width={30} height={126} vectorEffect="non-scaling-stroke" />
      </g>
      {/* Signal-green accents stay solid: the Q's tail and the final I's dot */}
      <path d="M108.4 108.4 L191 191" stroke="#C6F432" strokeWidth={30} />
      <rect x={1459} y={0} width={30} height={30} fill="#C6F432" />
    </svg>
  );
}
