"use client";

import { ArrowRight } from "lucide-react";

import { projects } from "@/data/site";
import { RagStory } from "@/components/ai/RagStory";
import { McpConsole } from "@/components/ai/McpConsole";
import { Capabilities } from "@/components/ai/Capabilities";
import { Container } from "@/components/site/Container";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/providers/TransitionProvider";

export function AIShowcase() {
  const rag = projects.find((p) => p.ai === "rag");
  const mcp = projects.find((p) => p.ai === "mcp");

  return (
    <section id="ai" className="relative scroll-mt-20 pt-28 md:pt-40">
      <Container>
        <SectionHeader
          index="01"
          label="Intelligence layer"
          title="I build products that *think* with their own data."
          intro="Not chatbots bolted on. Retrieval pipelines, tool servers and agent loops wired into real products — so answers come from real records, and actions happen in real systems."
        />
      </Container>

      {rag && <RagStory project={rag} />}

      {mcp && (
        <Container className="mt-28 md:mt-40">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute">
                <span className="text-signal">Case 02</span> — {mcp.tagline}
              </p>
              <h3 className="mt-3 font-display text-4xl font-medium tracking-[-0.04em] xl:text-5xl">
                {mcp.title}
              </h3>
              <p className="mt-5 leading-relaxed text-paper-dim">{mcp.summary}</p>
              <ul className="mt-6 space-y-3 border-t border-paper/10 pt-6">
                {mcp.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm text-paper-dim">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" />
                    {h}
                  </li>
                ))}
              </ul>
              <TransitionLink
                href={`/work/${mcp.slug}`}
                label={mcp.title}
                className="group mt-8 inline-flex items-center gap-2 text-sm text-paper-dim transition-colors hover:text-signal"
              >
                Read the case study
                <ArrowRight size={15} className="transition-transform duration-500 ease-expo group-hover:translate-x-1" />
              </TransitionLink>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-8">
              <McpConsole />
            </Reveal>
          </div>
        </Container>
      )}

      <Container className="mt-28 md:mt-40">
        <Capabilities />
      </Container>
    </section>
  );
}
