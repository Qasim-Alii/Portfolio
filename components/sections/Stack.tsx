"use client";

import { Fragment } from "react";

import { cn } from "@/lib/utils";
import { companies } from "@/data/site";
import { skillGroups } from "@/data/site";
import { Container } from "@/components/site/Container";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { Marquee } from "@/components/motion/Marquee";

export function Stack() {
  return (
    <section id="stack" className="relative scroll-mt-20 border-t border-paper/[0.06] py-28 md:py-40">
      <Container>
        <SectionHeader
          index="04"
          label="Capabilities"
          title="The *toolkit*."
          intro="Grouped the way I actually use it — from the model layer down to deployment."
        />
        <div className="border-t border-paper/10">
          {skillGroups.map((group, i) => (
            <Reveal
              key={group.label}
              className="grid gap-4 border-b border-paper/10 py-8 md:grid-cols-12 md:py-10"
            >
              <p className="flex gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute md:col-span-3 md:pt-3">
                <span className={group.highlight ? "text-signal" : undefined}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {group.label}
              </p>
              <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-1 md:col-span-9">
                {group.items.map((item, j) => (
                  <Fragment key={item}>
                    <li
                      className={cn(
                        "font-display text-[1.65rem] font-medium tracking-[-0.03em] transition-colors duration-300 md:text-[2.4rem]",
                        group.highlight ? "text-paper hover:text-signal" : "text-paper/75 hover:text-paper"
                      )}
                    >
                      {item}
                    </li>
                    {j < group.items.length - 1 && (
                      <li aria-hidden className="font-serif text-2xl italic text-paper-mute md:text-3xl">
                        /
                      </li>
                    )}
                  </Fragment>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute">
            Platforms &amp; services I&apos;ve shipped with
          </p>
          <Marquee duration={36}>
            {companies.map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-3 opacity-60 grayscale transition-[opacity,filter] duration-500 hover:opacity-100 hover:grayscale-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt="" className="h-7 w-auto" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.nameImg} alt={c.name} className="h-6 w-auto" />
              </div>
            ))}
          </Marquee>
        </div>
      </Container>
    </section>
  );
}
