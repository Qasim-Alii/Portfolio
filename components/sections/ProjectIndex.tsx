"use client";

import { useMemo, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";
import { useFinePointer, useReducedMotion } from "@/lib/hooks";
import { projects, type Project } from "@/data/site";
import { Container } from "@/components/site/Container";
import { ProjectMedia } from "@/components/site/ProjectMedia";
import { TransitionLink } from "@/components/providers/TransitionProvider";

/** Floating preview that trails the cursor over the list (desktop only). */
function Preview({
  project,
  x,
  y,
}: {
  project: Project | null;
  x: MotionValue<number>;
  y: MotionValue<number>;
}) {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-40"
      style={{ x, y }}
    >
      <div className="ml-10 -translate-y-1/2">
      <motion.div
        className="relative aspect-[16/10] w-[360px] overflow-hidden rounded-xl border border-paper/10 bg-ink-3 shadow-2xl shadow-black/50"
        initial={false}
        animate={{ scale: project ? 1 : 0.6, opacity: project ? 1 : 0 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
      >
        <AnimatePresence initial={false}>
          {project && (
            <motion.div
              key={project.slug}
              className="absolute inset-0"
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
            >
              <ProjectMedia project={project} sizes="360px" posterSize="sm" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      </div>
    </motion.div>
  );
}

export function ProjectIndex() {
  const list = useMemo(() => projects.filter((p) => !p.featured), []);
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(list.map((p) => p.category)))],
    [list]
  );
  const [filter, setFilter] = useState("All");
  const [hovered, setHovered] = useState<Project | null>(null);
  const fine = useFinePointer();
  const reduce = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 30, mass: 0.6 });
  const y = useSpring(my, { stiffness: 260, damping: 30, mass: 0.6 });

  const shown = filter === "All" ? list : list.filter((p) => p.category === filter);

  return (
    <section aria-labelledby="archive-title" className="relative pb-28 pt-28 md:pb-40 md:pt-40">
      <Container>
        <div className="flex flex-col gap-8 border-b border-paper/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute">
              <span className="text-signal">Archive</span> — {list.length} projects
            </p>
            <h3
              id="archive-title"
              className="mt-4 font-display text-5xl font-medium tracking-[-0.045em] md:text-7xl"
            >
              More <span className="font-serif font-normal italic text-signal">work</span>
            </h3>
          </div>
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={cn(
                  "relative rounded-full border px-4 py-1.5 text-xs transition-colors duration-300",
                  filter === c
                    ? "border-transparent text-ink"
                    : "border-paper/15 text-paper-dim hover:border-paper/40 hover:text-paper"
                )}
              >
                {filter === c && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-signal"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </div>

        <ul
          className="group/list"
          onPointerMove={(e) => {
            mx.set(e.clientX);
            my.set(e.clientY);
          }}
          onPointerLeave={() => setHovered(null)}
        >
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((p, i) => (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
              >
                <TransitionLink
                  href={`/work/${p.slug}`}
                  label={p.title}
                  onMouseEnter={() => setHovered(p)}
                  onFocus={() => setHovered(null)}
                  className="group grid grid-cols-12 items-center gap-4 border-b border-paper/10 py-6 transition-opacity duration-500 md:py-8 [@media(hover:hover)]:group-hover/list:opacity-40 [@media(hover:hover)]:hover:!opacity-100"
                >
                  <span className="col-span-2 font-mono text-xs text-paper-mute md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="col-span-9 md:col-span-6">
                    <span className="block font-display text-2xl font-medium tracking-[-0.035em] transition-transform duration-500 ease-expo group-hover:translate-x-3 md:text-4xl">
                      {p.title}
                    </span>
                    <span className="mt-1 block text-sm text-paper-dim md:hidden">{p.tagline}</span>
                  </span>
                  <span className="hidden text-sm text-paper-dim md:col-span-3 md:block">
                    {p.tagline}
                  </span>
                  <span className="col-span-1 flex justify-end md:col-span-2">
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-paper/15 transition-[background-color,border-color,color,transform] duration-500 ease-expo group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
                      <ArrowUpRight size={16} />
                    </span>
                  </span>
                </TransitionLink>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </Container>
      {fine && !reduce && <Preview project={hovered} x={x} y={y} />}
    </section>
  );
}
