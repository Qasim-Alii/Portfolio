import Image from "next/image";

import { cn } from "@/lib/utils";
import type { Project } from "@/data/site";

/** Typographic poster for projects without a screenshot (and for AI systems). */
export function ProjectPoster({
  project,
  className,
  size = "md",
}: {
  project: Project;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-ink-3", className)}>
      <div className="bg-grid-lines absolute inset-0" />
      {project.ai && <PosterGraph />}
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/4 h-full w-full bg-[radial-gradient(circle,rgba(198,244,50,0.10),transparent_60%)]"
      />
      <div className="absolute inset-0 flex flex-col justify-between p-5 md:p-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-signal md:text-[11px]">
          {project.category} — {project.tagline}
        </span>
        <span
          className={cn(
            "font-display font-medium leading-[0.9] tracking-[-0.04em] text-paper",
            size === "sm" && "text-3xl",
            size === "md" && "text-4xl md:text-6xl",
            size === "lg" && "text-5xl md:text-8xl"
          )}
        >
          {project.title}
        </span>
      </div>
    </div>
  );
}

/** Static node graph used as the AI poster texture. */
function PosterGraph() {
  const nodes = [
    [12, 30], [30, 18], [46, 40], [64, 22], [82, 36], [26, 62], [52, 70], [74, 58], [90, 72],
  ];
  const links = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [2, 6], [6, 7], [7, 4], [7, 8]];
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full opacity-60"
    >
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="rgba(237,237,232,0.14)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={0.9} fill={i % 3 === 0 ? "#C6F432" : "rgba(237,237,232,0.5)"} />
      ))}
    </svg>
  );
}

/** Screenshot when available, otherwise the poster. */
export function ProjectMedia({
  project,
  sizes,
  priority,
  className,
  posterSize,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
  posterSize?: "sm" | "md" | "lg";
}) {
  if (!project.image) {
    return <ProjectPoster project={project} className={className} size={posterSize} />;
  }
  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-ink-3", className)}>
      <Image
        src={project.image}
        alt={`${project.title} — ${project.tagline}`}
        fill
        sizes={sizes}
        priority={priority}
        className={
          project.imageFit === "contain" ? "object-contain" : "object-cover object-top"
        }
      />
    </div>
  );
}
