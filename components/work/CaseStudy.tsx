"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import type { Project } from "@/data/site";
import { Container } from "@/components/site/Container";
import { ProjectMedia } from "@/components/site/ProjectMedia";
import { RollButton } from "@/components/site/RollButton";
import { SignalDivider } from "@/components/site/SectionHeader";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { FadeIn, Reveal } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { RagFlowList, RagPlayer } from "@/components/ai/RagStory";
import { McpConsole } from "@/components/ai/McpConsole";

export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  const coverRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: coverRef, offset: ["start start", "end start"] });
  const coverY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  const meta = [
    { label: "Role", value: project.role },
    { label: "Category", value: `${project.category} — ${project.tagline}` },
    { label: "Stack", value: project.stack.join(", ") },
  ];

  return (
    <article>
      {/* Cover — height must match the image transition target (min(78vh, 820px)). */}
      <header ref={coverRef} className="relative h-[min(78vh,820px)] w-full overflow-hidden">
        <motion.div className="absolute inset-0" style={reduce ? undefined : { y: coverY }}>
          <ProjectMedia project={project} sizes="100vw" priority posterSize="lg" />
        </motion.div>
        <div className="absolute inset-0 bg-ink/30" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
        <Container className="absolute inset-x-0 bottom-0 pb-10 md:pb-14">
          <FadeIn delay={0.25}>
            <TransitionLink
              href="/#work"
              label="work"
              className="group mb-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-paper-dim transition-colors hover:text-signal"
            >
              <ArrowLeft size={14} className="transition-transform duration-500 ease-expo group-hover:-translate-x-1" />
              All work
            </TransitionLink>
          </FadeIn>
          <SplitReveal
            as="h1"
            text={project.title}
            trigger="mount"
            delay={0.35}
            className="font-display text-[clamp(3rem,10vw,10rem)] font-semibold leading-[0.86] tracking-[-0.06em]"
          />
          <FadeIn delay={0.7}>
            <p className="mt-4 font-serif text-2xl italic text-signal md:text-3xl">{project.tagline}</p>
          </FadeIn>
        </Container>
      </header>

      <Container className="py-20 md:py-28">
        <dl className="grid gap-8 border-y border-paper/10 py-8 md:grid-cols-4">
          {meta.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.06}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute">{m.label}</dt>
              <dd className="mt-2 text-paper">{m.value}</dd>
            </Reveal>
          ))}
          <Reveal delay={0.18}>
            <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute">Live</dt>
            <dd className="mt-2">
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-paper transition-colors hover:text-signal"
                >
                  {new URL(project.link).hostname.replace(/^www\./, "")}
                  <ArrowUpRight size={15} className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ) : (
                <span className="text-paper-dim">Private / internal</span>
              )}
            </dd>
          </Reveal>
        </dl>

        <div className="mt-20 grid gap-12 md:mt-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SignalDivider index="01" label="Overview" />
          </div>
          <Reveal className="lg:col-span-8">
            <p className="font-display text-2xl font-medium leading-snug tracking-[-0.025em] md:text-[2.1rem] md:leading-[1.25]">
              {project.overview}
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-12 md:mt-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SignalDivider index="02" label="Highlights" />
          </div>
          <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {project.highlights.map((h, i) => (
              <Reveal as="li" key={h} delay={(i % 2) * 0.08} className="border-t border-paper/10 pt-5">
                <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 text-lg leading-relaxed text-paper">{h}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        {project.ai && (
          <div className="mt-20 md:mt-28">
            <SignalDivider index="03" label="How it works" />
            <div className="mt-12">
              {project.ai === "rag" ? (
                <>
                  <div className="hidden lg:block">
                    <RagPlayer />
                  </div>
                  <div className="lg:hidden">
                    <RagFlowList showLabel={false} />
                  </div>
                </>
              ) : (
                <McpConsole />
              )}
            </div>
            <p className="mt-6 font-mono text-[11px] text-paper-mute">
              Illustrative walkthrough — sample data, not real patient or employee records.
            </p>
          </div>
        )}

        <div className="mt-20 flex flex-wrap gap-3 md:mt-28">
          {project.link && (
            <RollButton href={project.link} icon={<ArrowUpRight size={16} />}>
              Visit live site
            </RollButton>
          )}
          <RollButton href="/#contact" variant="ghost">
            Start a project
          </RollButton>
        </div>
      </Container>

      {/* Next project */}
      <TransitionLink
        href={`/work/${next.slug}`}
        label={next.title}
        data-cursor="Next case"
        className="group relative block overflow-hidden border-t border-paper/10"
      >
        <div className="absolute inset-0 opacity-0 transition-opacity duration-700 ease-expo group-hover:opacity-30">
          <ProjectMedia project={next} sizes="100vw" posterSize="lg" />
        </div>
        <Container className="relative py-20 md:py-32">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute">
            <span className="text-signal">Next</span> — {next.tagline}
          </p>
          <p className="mt-4 flex items-center gap-6 font-display text-[clamp(2.75rem,9vw,9rem)] font-semibold leading-[0.9] tracking-[-0.06em] transition-transform duration-700 ease-expo group-hover:translate-x-4">
            {next.title}
            <ArrowRight className="h-[0.5em] w-[0.5em] shrink-0 text-signal transition-transform duration-700 ease-expo group-hover:translate-x-3" />
          </p>
        </Container>
      </TransitionLink>
    </article>
  );
}
