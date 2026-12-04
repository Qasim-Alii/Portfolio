"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";

import { education, experience, process, projects, site } from "@/data/site";
import { Container } from "@/components/site/Container";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";

const TERMINAL: { kind: "cmd" | "out"; text: string }[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "qasim ali — full-stack javascript & ai engineer" },
  { kind: "cmd", text: "cat profile.json" },
  {
    kind: "out",
    text: JSON.stringify(
      {
        based_in: site.location,
        experience: `${site.years}+ years`,
        focus: ["MERN", "Next.js", "RAG", "MCP", "Agents"],
        education: `${education.degree}, ${education.school}`,
        status: "open to new opportunities",
      },
      null,
      2
    ),
  },
];

/** Terminal card that types its commands when it scrolls into view. */
function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const total = TERMINAL.reduce((n, l) => n + (l.kind === "cmd" ? l.text.length : 1), 0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (reduce) {
      setTyped(total);
      return;
    }
    if (!inView) return;
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setTyped(n);
      if (n >= total) window.clearInterval(id);
    }, 38);
    return () => window.clearInterval(id);
  }, [inView, reduce, total]);

  let budget = typed;
  const finished = typed >= total;

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-[24px] border border-paper/10 bg-ink-2/80"
    >
      <div className="flex items-center gap-2 border-b border-paper/10 px-5 py-3.5">
        <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
        <span className="ml-3 font-mono text-[11px] text-paper-mute">~/qasim — zsh</span>
      </div>
      <div className="min-h-[360px] p-5 font-mono text-[12.5px] leading-relaxed md:p-7">
        <span className="sr-only">
          {TERMINAL.map((l) => (l.kind === "cmd" ? `$ ${l.text}` : l.text)).join("\n")}
        </span>
        <div aria-hidden>
          {TERMINAL.map((line, i) => {
            if (budget <= 0) return null;
            if (line.kind === "cmd") {
              const visible = line.text.slice(0, budget);
              budget -= line.text.length;
              return (
                <p key={i} className={i > 0 ? "mt-4" : undefined}>
                  <span className="text-signal">$</span> <span className="text-paper">{visible}</span>
                </p>
              );
            }
            budget -= 1;
            return (
              <pre key={i} className="mt-1 whitespace-pre-wrap text-paper-dim">
                {line.text}
              </pre>
            );
          })}
          <p className="mt-4">
            <span className="text-signal">$</span> {finished && <span className="caret" />}
          </p>
        </div>
      </div>
    </div>
  );
}

function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });

  return (
    <div className="mt-28 md:mt-40">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute">
        <span className="text-signal">How I work</span> — three phases
      </p>
      <ol ref={ref} className="relative mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
        <span aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-paper/10 md:block" />
        <motion.span
          aria-hidden
          className="absolute left-0 right-0 top-[7px] hidden h-px origin-left bg-signal md:block"
          style={reduce ? undefined : { scaleX: scrollYProgress }}
        />
        {process.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 0.1} className="relative">
            <span aria-hidden className="relative z-10 block h-[15px] w-[15px] rounded-full border border-signal bg-ink" />
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-signal">
              Phase {String(i + 1).padStart(2, "0")}
            </p>
            <h4 className="mt-3 font-display text-3xl font-medium tracking-[-0.035em]">{step.title}</h4>
            <p className="mt-3 max-w-sm leading-relaxed text-paper-dim">{step.body}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

export function About() {
  const stats = [
    { value: site.years, suffix: "+", label: "Years shipping production code" },
    { value: projects.length, suffix: "", label: "Products worked on" },
    { value: projects.filter((p) => p.ai).length, suffix: "", label: "AI systems shipped" },
    { value: experience.length, suffix: "", label: "Companies" },
  ];

  return (
    <section id="about" className="relative scroll-mt-20 border-t border-paper/[0.06] py-28 md:py-40">
      <Container>
        <SectionHeader
          index="03"
          label="About"
          title="Engineer by trade, *product-minded* by habit."
        />
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="font-display text-2xl font-medium leading-snug tracking-[-0.025em] md:text-3xl">
                I&apos;m Qasim — a full-stack JavaScript developer from Karachi with {site.years}+ years
                of building products people actually use.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-paper-dim">
                I&apos;ve shipped marketplaces, healthcare and booking platforms, e-commerce and
                real-time apps with React, Next.js, Node.js and MongoDB — owning features from the
                database to the deployment.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-5 text-lg leading-relaxed text-paper-dim">
                Lately my work sits where product engineering meets applied AI: RAG pipelines that
                make sense of medical reports, and MCP tool layers that let teams talk to their own
                data. I care about the unglamorous parts — scoping, grounding, latency and UX — that
                make AI features trustworthy.
              </p>
            </Reveal>
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-paper/10 pt-10">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.06} className="flex flex-col">
                  <dt className="order-2 mt-2 text-sm text-paper-dim">{s.label}</dt>
                  <dd className="order-1 font-display text-6xl font-medium tracking-[-0.05em] md:text-7xl">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
          <Reveal delay={0.1} className="lg:col-span-6">
            <Terminal />
          </Reveal>
        </div>
        <Process />
      </Container>
    </section>
  );
}
