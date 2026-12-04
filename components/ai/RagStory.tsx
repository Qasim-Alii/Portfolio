"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";
import { ArrowRight, Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Project } from "@/data/site";
import { Container } from "@/components/site/Container";
import { Reveal } from "@/components/motion/Reveal";
import { scrollToTarget, useLenis } from "@/components/providers/SmoothScroll";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { RagDiagram } from "./RagDiagram";
import { RagArtifact, RagStepPanel } from "./RagPanel";
import { RAG_STEPS } from "./ragData";

function StepTicks({ step, onSelect }: { step: number; onSelect: (i: number) => void }) {
  return (
    <div>
      <div className="flex gap-1.5">
        {RAG_STEPS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Step ${i + 1}: ${s.title}`}
            aria-current={i === step ? "step" : undefined}
            className="group flex h-6 flex-1 items-center"
          >
            <span
              className={cn(
                "h-[2px] w-full rounded-full transition-colors duration-500",
                i <= step ? "bg-signal" : "bg-paper/15 group-hover:bg-paper/40"
              )}
            />
          </button>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-8 font-mono text-[9.5px] uppercase tracking-[0.16em] text-paper-mute">
        <span className="col-span-4">Ingest</span>
        <span className="col-span-2">Query</span>
        <span className="col-span-2">Respond</span>
      </div>
    </div>
  );
}

function CaseLabel({ project, index }: { project: Project; index: string }) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute">
        <span className="text-signal">Case {index}</span> — {project.tagline}
      </p>
      <h3 className="mt-3 font-display text-4xl font-medium tracking-[-0.04em] xl:text-5xl">
        {project.title}
      </h3>
    </div>
  );
}

/** Desktop: the section pins while scrolling advances the pipeline step by step. */
function RagPinned({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [step, setStep] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(RAG_STEPS.length - 1, Math.max(0, Math.floor(v * RAG_STEPS.length)));
    setStep((prev) => (prev === next ? prev : next));
  });

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    scrollToTarget(lenis, top + ((i + 0.5) / RAG_STEPS.length) * travel);
  };

  return (
    <div ref={ref} className="relative" style={{ height: `${RAG_STEPS.length * 50 + 100}vh` }}>
      <div className="sticky top-0 flex h-screen items-center pt-16">
        <Container className="grid grid-cols-12 items-center gap-10">
          <div className="col-span-5 flex flex-col gap-8">
            <CaseLabel project={project} index="01" />
            <StepTicks step={step} onSelect={jump} />
            <RagStepPanel step={step} />
            <TransitionLink
              href={`/work/${project.slug}`}
              label={project.title}
              className="group inline-flex w-fit items-center gap-2 text-sm text-paper-dim transition-colors hover:text-signal"
            >
              Read the case study
              <ArrowRight size={15} className="transition-transform duration-500 ease-expo group-hover:translate-x-1" />
            </TransitionLink>
          </div>
          <div className="col-span-7">
            <div className="relative rounded-[28px] border border-paper/10 bg-ink-2/80 p-6 xl:p-8">
              <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-paper-mute">
                <span>rag-pipeline.live</span>
                <span>
                  step <span className="text-signal">{step + 1}</span> / {RAG_STEPS.length}
                </span>
              </div>
              <RagDiagram step={step} />
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

/** Mobile: a vertical flow — each step is a card on a rail that draws as you scroll. */
export function RagFlowList({ showLabel = true, project }: { showLabel?: boolean; project?: Project }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });

  return (
    <div>
      {showLabel && project && <CaseLabel project={project} index="01" />}
      <ol ref={ref} className="relative mt-10 space-y-10 pl-8">
        <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-paper/10" />
        <motion.span
          aria-hidden
          className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-signal"
          style={reduce ? undefined : { scaleY: scrollYProgress }}
        />
        {RAG_STEPS.map((s, i) => (
          <Reveal as="li" key={s.id} className="relative">
            <span
              aria-hidden
              className="absolute -left-8 top-1 h-[11px] w-[11px] rounded-full border border-signal bg-ink"
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-signal">
              {String(i + 1).padStart(2, "0")} — {s.lane}
            </p>
            <h4 className="mt-2 font-display text-2xl font-medium tracking-[-0.03em]">{s.title}</h4>
            <p className="mt-2 leading-relaxed text-paper-dim">{s.body}</p>
            <div className="mt-5">
              <RagArtifact step={i} live={false} />
            </div>
          </Reveal>
        ))}
      </ol>
      {project && (
        <TransitionLink
          href={`/work/${project.slug}`}
          label={project.title}
          className="mt-10 inline-flex items-center gap-2 text-sm text-signal"
        >
          Read the case study <ArrowRight size={15} />
        </TransitionLink>
      )}
    </div>
  );
}

export function RagStory({ project }: { project: Project }) {
  return (
    <>
      <div className="hidden lg:block">
        <RagPinned project={project} />
      </div>
      <Container className="lg:hidden">
        <RagFlowList project={project} />
      </Container>
    </>
  );
}

/** Case-study version: auto-plays through the steps while visible, with controls. */
export function RagPlayer() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(!reduce);

  useEffect(() => {
    if (!playing || !inView || reduce) return;
    const id = window.setTimeout(
      () => setStep((s) => (s + 1) % RAG_STEPS.length),
      RAG_STEPS[step].id === "generate" ? 7000 : 3400
    );
    return () => window.clearTimeout(id);
  }, [step, playing, inView, reduce]);

  return (
    <div ref={ref} className="grid grid-cols-12 items-start gap-10">
      <div className="col-span-5 flex flex-col gap-8">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="grid h-10 w-10 place-items-center rounded-full border border-paper/20 transition-colors hover:border-signal hover:text-signal"
            aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
          <div className="flex-1">
            <StepTicks
              step={step}
              onSelect={(i) => {
                setPlaying(false);
                setStep(i);
              }}
            />
          </div>
        </div>
        <RagStepPanel step={step} />
      </div>
      <div className="col-span-7 rounded-[28px] border border-paper/10 bg-ink-2/80 p-6 xl:p-8">
        <RagDiagram step={step} />
      </div>
    </div>
  );
}
