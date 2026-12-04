"use client";

import { ArrowUpRight } from "lucide-react";

import { site } from "@/data/site";
import { Container } from "@/components/site/Container";
import { SignalDivider } from "@/components/site/SectionHeader";
import { LocalTime } from "@/components/site/LocalTime";
import { RollButton } from "@/components/site/RollButton";
import { CopyEmailButton } from "@/components/site/CopyEmailButton";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { BriefBuilder } from "@/components/contact/BriefBuilder";

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 border-t border-paper/[0.06] py-28 md:py-40">
      <Container>
        <SignalDivider index="07" label="Contact" />
        <SplitReveal
          as="h2"
          text="Have an *intelligent* idea? Let's build it."
          className="mt-12 max-w-[15ch] font-display text-[clamp(3rem,9vw,9.5rem)] font-medium leading-[0.9] tracking-[-0.055em]"
        />

        {/* Project brief form */}
        <div className="mt-20 md:mt-28">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute">
                Start a project
              </p>
              <p className="mt-3 max-w-xl font-display text-3xl font-medium leading-tight tracking-[-0.035em] md:text-4xl">
                Three quick choices, and your brief{" "}
                <span className="font-serif italic text-signal">writes itself</span>.
              </p>
            </div>
            <p className="max-w-xs text-paper-dim">
              It lands straight in my inbox — no forms to chase, no sales calls.
            </p>
          </Reveal>
          <Reveal>
            <BriefBuilder />
          </Reveal>
        </div>

        <div className="mt-24 grid gap-14 border-t border-paper/10 pt-16 md:mt-32 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-3 font-display text-[clamp(1.35rem,3.4vw,3rem)] font-medium tracking-[-0.03em]"
            >
              <span className="relative">
                {site.email}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-signal transition-transform duration-700 ease-expo group-hover:origin-left group-hover:scale-x-100" />
              </span>
              <ArrowUpRight className="h-[0.8em] w-[0.8em] text-signal transition-transform duration-500 ease-expo group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
            <div className="mt-10 flex flex-wrap gap-3">
              <Magnetic>
                <CopyEmailButton />
              </Magnetic>
              <Magnetic>
                <RollButton href={site.resume} variant="ghost" icon={<ArrowUpRight size={16} />}>
                  Download résumé
                </RollButton>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="grid grid-cols-2 gap-10 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute">
                Elsewhere
              </p>
              <ul className="mt-5 space-y-3">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-lg text-paper-dim transition-colors hover:text-paper"
                    >
                      {s.label}
                      <ArrowUpRight size={16} className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute">
                Status
              </p>
              <ul className="mt-5 space-y-3 text-lg text-paper-dim">
                <li className="flex items-center gap-2 text-paper">
                  <span className="h-2 w-2 rounded-full bg-signal" /> Available
                </li>
                <li>{site.location}</li>
                <li>
                  <LocalTime />
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
