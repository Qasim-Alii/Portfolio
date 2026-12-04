"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { EASE_OUT } from "@/lib/motion";
import { projects, type Project } from "@/data/site";
import { Container } from "@/components/site/Container";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ProjectMedia } from "@/components/site/ProjectMedia";
import { TransitionLink } from "@/components/providers/TransitionProvider";

function StackCard({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);

  // Cards underneath shrink and dim as the next one slides over them.
  const targetScale = 1 - (total - 1 - index) * 0.045;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const dim = useTransform(progress, [index / total, 1], [0, (total - 1 - index) * 0.16]);

  // Inner image parallax.
  const { scrollYProgress } = useScroll({ target: articleRef, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const caseHref = `/work/${project.slug}`;
  const transitionImage = project.image
    ? { src: project.image, fit: project.imageFit, getEl: () => frameRef.current }
    : undefined;

  return (
    <div className="sticky top-0 flex h-[100svh] items-center justify-center px-3 md:px-6">
      <motion.article
        ref={articleRef}
        style={reduce ? { top: index * 18 } : { scale, top: index * 18 }}
        className="relative flex h-[min(82svh,780px)] w-full max-w-[1360px] origin-top flex-col-reverse overflow-hidden rounded-[28px] border border-paper/10 bg-ink-2 lg:flex-row"
      >
        <div className="flex flex-1 flex-col justify-between gap-4 p-6 md:p-10 lg:w-[42%] lg:flex-none">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute">
            <span>
              <span className="text-signal">{String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
            </span>
            <span>{project.category}</span>
          </div>

          <div>
            <h3 className="font-display text-[clamp(2.2rem,4.6vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.045em]">
              {project.title}
            </h3>
            <p className="mt-1 font-serif text-lg italic text-paper-dim md:mt-2 md:text-2xl">
              {project.tagline}
            </p>
            <p className="mt-4 line-clamp-2 max-w-md leading-relaxed text-paper-dim md:mt-5 md:line-clamp-none">
              {project.summary}
            </p>
            <ul className="mt-6 hidden flex-wrap gap-2 sm:flex">
              {project.stack.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-paper/15 px-3 py-1 font-mono text-[11px] text-paper-dim transition-colors duration-300 hover:border-signal hover:text-signal"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <TransitionLink
              href={caseHref}
              label={project.title}
              image={transitionImage}
              className="group inline-flex items-center gap-2 text-sm font-medium"
            >
              <span className="relative">
                Case study
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-signal transition-transform duration-500 ease-expo group-hover:origin-left group-hover:scale-x-100" />
              </span>
              <ArrowRight size={15} className="transition-transform duration-500 ease-expo group-hover:translate-x-1" />
            </TransitionLink>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm text-paper-dim transition-colors hover:text-paper"
              >
                Live site
                <ArrowUpRight size={15} className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
          </div>
        </div>

        <TransitionLink
          href={caseHref}
          label={project.title}
          image={transitionImage}
          data-cursor="View case"
          aria-label={`Open the ${project.title} case study`}
          className="group relative block h-[42%] shrink-0 p-3 pb-0 lg:h-auto lg:flex-1 lg:p-3 lg:pl-0"
        >
          <motion.div
            ref={frameRef}
            className="relative h-full w-full overflow-hidden rounded-2xl"
            initial={reduce ? false : { clipPath: "inset(14% 10% 14% 10% round 16px)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.3, ease: EASE_OUT }}
          >
            <div className="absolute inset-0 transition-transform duration-700 ease-expo group-hover:scale-[1.035]">
              <motion.div
                className="absolute -inset-y-[8%] inset-x-0"
                style={reduce ? undefined : { y: imageY }}
              >
                <ProjectMedia
                  project={project}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  posterSize="lg"
                />
              </motion.div>
            </div>
          </motion.div>
        </TransitionLink>

        <motion.div
          aria-hidden
          style={reduce ? undefined : { opacity: dim }}
          className="pointer-events-none absolute inset-0 bg-ink opacity-0"
        />
      </motion.article>
    </div>
  );
}

export function SelectedWork() {
  const featured = projects.filter((p) => p.featured);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="work" className="relative scroll-mt-20 pt-28 md:pt-40">
      <Container>
        <SectionHeader
          index="02"
          label="Selected work"
          title="Platforms in *production*."
          intro="Marketplaces, booking systems and dashboards used by real customers — built end to end, from data model to deployment."
        />
      </Container>
      <div ref={ref} className="relative">
        {featured.map((p, i) => (
          <StackCard
            key={p.slug}
            project={p}
            index={i}
            total={featured.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
