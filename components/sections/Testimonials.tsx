"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";
import { testimonials } from "@/data/site";
import { Container } from "@/components/site/Container";
import { SectionHeader } from "@/components/site/SectionHeader";

const DURATION = 9; // seconds per quote

/**
 * One quote at a time, set large in the serif. Auto-advances only while
 * visible and not hovered; the progress line doubles as the timer.
 */
export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);
  const t = testimonials[index];
  const initials = t.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Testimonials"
      className="relative border-t border-paper/[0.06] py-28 md:py-40"
    >
      <Container>
        <SectionHeader index="06" label="Kind words" title="What clients *say*." />
        <div
          ref={ref}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="grid gap-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-9">
            <div className="relative min-h-[15em] md:min-h-[11em]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={index}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.6, ease: EASE_OUT }}
                  aria-live={paused ? "polite" : "off"}
                >
                  <blockquote className="font-serif text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.22] tracking-[-0.01em] text-paper">
                    <span className="text-signal">“</span>
                    {t.quote}
                    <span className="text-signal">”</span>
                  </blockquote>
                  <figcaption className="mt-10 flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-full border border-paper/15 bg-ink-3 font-mono text-xs">
                      {initials}
                    </span>
                    <span>
                      <span className="block font-medium">{t.name}</span>
                      <span className="block text-sm text-paper-dim">{t.title}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-col justify-end gap-6 lg:col-span-3">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute">
              <span>
                <span className="text-signal">{String(index + 1).padStart(2, "0")}</span> /{" "}
                {String(testimonials.length).padStart(2, "0")}
              </span>
              <div className="flex gap-2">
                {([-1, 1] as const).map((dir) => (
                  <button
                    key={dir}
                    type="button"
                    onClick={() => go(dir)}
                    aria-label={dir === -1 ? "Previous testimonial" : "Next testimonial"}
                    className="grid h-11 w-11 place-items-center rounded-full border border-paper/15 text-paper transition-colors duration-300 hover:border-signal hover:bg-signal hover:text-ink"
                  >
                    {dir === -1 ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-px overflow-hidden bg-paper/10">
              {!reduce && (
                <span
                  key={index}
                  className={cn("block h-full origin-left bg-signal", (!inView || paused) && "paused")}
                  style={{ animation: `testimonial-progress ${DURATION}s linear forwards` }}
                  onAnimationEnd={() => go(1)}
                />
              )}
            </div>
          </div>
        </div>
      </Container>
      <style>{`@keyframes testimonial-progress { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </section>
  );
}
