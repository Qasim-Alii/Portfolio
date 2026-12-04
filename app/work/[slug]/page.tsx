import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getProject, projects } from "@/data/site";
import { CaseStudy } from "@/components/work/CaseStudy";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};
  const title = `${project.title} — ${project.tagline} | Qasim Ali`;
  return {
    title,
    description: project.summary,
    openGraph: { title, description: project.summary },
  };
}

export default function WorkPage({ params }: Params) {
  const project = getProject(params.slug);
  if (!project) notFound();
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  return <CaseStudy project={project} next={next} />;
}
