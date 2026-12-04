"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useScroll,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";

import { cn } from "@/lib/utils";
import { education, experience } from "@/data/site";
import { Container } from "@/components/site/Container";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

function TimelineNode({ current }: { current?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const lit = useInView(ref, { once: true, margin: "-50% 0px -50% 0px" });
  return (
    <span
      ref={ref}
      aria-hidden
      className={cn(
        "absolute -left-10 top-2 h-[11px] w-[11px] rounded-full border transition-[background-color,border-color,box-shadow] duration-700 md:-left-16",
        lit ? "border-signal bg-signal shadow-[0_0_0_5px_rgba(198,244,50,0.12)]" : "border-paper/30 bg-ink"
      )}
    >
      {current && lit && (
        <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-50 motion-reduce:hidden" />
      )}
    </span>
  );
}

export function ExperienceTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 55%", "end 55%"] });

  return (
    <section id="experience" className="relative scroll-mt-20 border-t border-paper/[0.06] py-28 md:py-40">
      <Container>
        <SectionHeader
          index="05"
          label="Experience"
          title="Four years of *shipping*."
          intro="From internship to owning full-stack infrastructure — and, most recently, bringing AI into production products."
        />
        <ol ref={ref} className="relative pl-10 md:pl-16">
          <span aria-hidden className="absolute bottom-0 left-[5px] top-2 w-px bg-paper/10" />
          <motion.span
            aria-hidden
            className="absolute bottom-0 left-[5px] top-2 w-px origin-top bg-signal"
            style={reduce ? undefined : { scaleY: scrollYProgress }}
          />

          {experience.map((job) => (
            <li key={job.company + job.period} className="relative pb-16 md:pb-24">
              <TimelineNode current={job.current} />
              <div className="grid gap-6 md:grid-cols-12">
                <Reveal className="md:col-span-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper-dim">
                    {job.period}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute">
                    {job.location}
                  </p>
                  {job.current && (
                    <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-signal/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-signal">
                      Current
                    </p>
                  )}
                </Reveal>
                <Reveal delay={0.08} className="md:col-span-9">
                  <h3 className="font-display text-3xl font-medium tracking-[-0.035em] md:text-[2.75rem] md:leading-tight">
                    {job.role}
                  </h3>
                  <p className="mt-1 font-serif text-2xl italic text-signal">{job.company}</p>
                  <ul className="mt-6 max-w-3xl space-y-3">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-4 leading-relaxed text-paper-dim">
                        <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-paper/30" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {job.stack.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-paper/15 px-3 py-1 font-mono text-[11px] text-paper-dim"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </li>
          ))}

          <li className="relative">
            <TimelineNode />
            <div className="grid gap-6 md:grid-cols-12">
              <Reveal className="md:col-span-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper-dim">
                  {education.period}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute">
                  Education
                </p>
              </Reveal>
              <Reveal delay={0.08} className="md:col-span-9">
                <h3 className="font-display text-3xl font-medium tracking-[-0.035em] md:text-[2.75rem] md:leading-tight">
                  {education.degree}
                </h3>
                <p className="mt-1 font-serif text-2xl italic text-signal">{education.school}</p>
              </Reveal>
            </div>
          </li>
        </ol>
      </Container>
    </section>
  );
}
