"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { site } from "@/data/site";
import { EmbeddingField } from "@/components/hero/EmbeddingField";
import { FadeIn } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { LocalTime } from "@/components/site/LocalTime";
import { RollButton } from "@/components/site/RollButton";

/**
 * Entrance choreography (≈1.4s):
 *   0.00s field fades in → 0.15s status line → 0.30s name rises letter by
 *   letter → 0.75s statement → 1.05s supporting copy → 1.15s CTAs → 1.35s
 *   footer rail with scroll cue. On scroll the name drifts up and fades while
 *   the field moves at a slower rate (parallax).
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const fieldY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  return (
    <section
      ref={ref}
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      <motion.div style={reduce ? undefined : { y: fieldY }} className="absolute inset-0">
        <EmbeddingField />
      </motion.div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink"
      />

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-8 pt-28 md:px-10 md:pb-12"
      >
        <FadeIn
          delay={0.15}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-paper-dim"
        >
          <span className="flex items-center gap-2 text-paper">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            Available for work
          </span>
          <span>
            {site.location} — <LocalTime />
          </span>
        </FadeIn>

        <h1 className="mt-5 font-display text-[clamp(3.6rem,17vw,18.5rem)] font-semibold leading-[0.8] tracking-[-0.065em] md:mt-6">
          <SplitReveal as="span" text={site.name} by="char" trigger="mount" delay={0.3} stagger={0.045} className="block" />
        </h1>

        <div className="mt-8 grid gap-10 md:mt-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SplitReveal
              as="p"
              trigger="mount"
              delay={0.75}
              text="Full-stack engineer building *intelligent* products."
              className="font-display text-[clamp(1.65rem,3.3vw,2.9rem)] font-medium leading-[1.04] tracking-[-0.035em]"
            />
            <FadeIn delay={1.05}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-paper-dim md:text-lg">
                {site.years}+ years shipping MERN &amp; Next.js platforms — now wiring LLMs into them
                with RAG pipelines, MCP tool servers and agentic workflows.
              </p>
            </FadeIn>
          </div>
          <FadeIn
            delay={1.15}
            className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end"
          >
            <Magnetic>
              <RollButton href="#ai" icon={<ArrowDownRight size={16} />}>
                Explore my work
              </RollButton>
            </Magnetic>
            <Magnetic>
              <RollButton href={site.resume} variant="ghost" icon={<ArrowUpRight size={16} />}>
                Résumé
              </RollButton>
            </Magnetic>
          </FadeIn>
        </div>

        <FadeIn
          delay={1.35}
          className="mt-12 flex items-center justify-between gap-6 border-t border-paper/10 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-paper-mute md:text-[11px]"
        >
          <span className="truncate">RAG · MCP · Agents · MERN · Next.js · TypeScript</span>
          <span className="flex shrink-0 items-center gap-3">
            Scroll
            <span className="relative h-8 w-px overflow-hidden bg-paper/15">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-cue bg-signal" />
            </span>
          </span>
        </FadeIn>
      </motion.div>
    </section>
  );
}
