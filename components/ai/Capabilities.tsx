"use client";

import { useEffect, useRef, useState } from "react";
import {
  useInView,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

const SIGNAL = "#C6F432";

/** Pause/resume SMIL animations inside an <svg> with visibility. */
function useSvgPause(active: boolean) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (active) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }, [active]);
  return ref;
}

/** Retrieval: a query picks the 3 most relevant chunks out of many. */
function RetrievalViz({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const COLS = 10;
  const ROWS = 4;
  const [picked, setPicked] = useState<number[]>([3, 17, 26]);

  useEffect(() => {
    if (!active || reduce) return;
    const id = window.setInterval(() => {
      const s = new Set<number>();
      while (s.size < 3) s.add(Math.floor(Math.random() * COLS * ROWS));
      setPicked(Array.from(s));
    }, 1900);
    return () => window.clearInterval(id);
  }, [active, reduce]);

  return (
    <svg viewBox="0 0 300 150" className="h-full w-full" aria-hidden>
      {picked.map((i) => {
        const c = i % COLS;
        const r = Math.floor(i / COLS);
        return (
          <line
            key={`${i}-${picked.join()}`}
            x1={28}
            y1={75}
            x2={74 + c * 22 + 7}
            y2={22 + r * 29 + 10}
            stroke={SIGNAL}
            strokeOpacity={0.55}
            className={reduce ? undefined : "cap-line"}
          />
        );
      })}
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const c = i % COLS;
        const r = Math.floor(i / COLS);
        const on = picked.includes(i);
        return (
          <rect
            key={i}
            x={74 + c * 22}
            y={22 + r * 29}
            width={14}
            height={20}
            rx={3}
            style={{
              fill: on ? SIGNAL : "rgba(237,237,232,0.06)",
              stroke: on ? SIGNAL : "rgba(237,237,232,0.12)",
              transition: "fill .5s, stroke .5s",
            }}
          />
        );
      })}
      <circle cx={28} cy={75} r={7} fill="none" stroke={SIGNAL} />
      <circle cx={28} cy={75} r={2.5} fill={SIGNAL} />
      <text x={28} y={98} textAnchor="middle" className="font-mono" style={{ fontSize: 9, fill: "rgba(237,237,232,0.45)" }}>
        query
      </text>
    </svg>
  );
}

/** MCP: an agent hub dispatching calls to tools and receiving results. */
function HubViz({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const ref = useSvgPause(active);
  const tools = ["db", "api", "files", "mail", "calendar", "crm"];
  const cx = 150;
  const cy = 75;
  return (
    <svg ref={ref} viewBox="0 0 300 150" className="h-full w-full" aria-hidden>
      {tools.map((t, i) => {
        const a = (i / tools.length) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(a) * 112;
        const y = cy + Math.sin(a) * 54;
        const path = `M ${cx} ${cy} L ${x.toFixed(1)} ${y.toFixed(1)}`;
        return (
          <g key={t}>
            <path d={path} stroke="rgba(237,237,232,0.14)" strokeDasharray="2 3" />
            {!reduce && (
              <circle r={2.6} fill={SIGNAL}>
                <animateMotion
                  dur="2.4s"
                  begin={`-${i * 0.4}s`}
                  repeatCount="indefinite"
                  path={path}
                  keyPoints="0;1;0"
                  keyTimes="0;0.5;1"
                  calcMode="linear"
                />
              </circle>
            )}
            <rect x={x - 22} y={y - 9} width={44} height={18} rx={9} fill="#151517" stroke="rgba(237,237,232,0.18)" />
            <text x={x} y={y + 3} textAnchor="middle" className="font-mono" style={{ fontSize: 8.5, fill: "rgba(237,237,232,0.75)" }}>
              {t}
            </text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={20} fill="rgba(198,244,50,0.08)" stroke={SIGNAL} />
      <text x={cx} y={cy + 3} textAnchor="middle" className="font-mono" style={{ fontSize: 9, fill: SIGNAL }}>
        agent
      </text>
    </svg>
  );
}

/** Agents: plan → act → observe → reflect, cycling until the task is done. */
function LoopViz({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const ref = useSvgPause(active);
  const cx = 150;
  const cy = 75;
  const r = 50;
  const labels = [
    { t: "plan", x: cx, y: cy - r - 9, anchor: "middle" },
    { t: "act", x: cx + r + 10, y: cy + 3, anchor: "start" },
    { t: "observe", x: cx, y: cy + r + 15, anchor: "middle" },
    { t: "reflect", x: cx - r - 10, y: cy + 3, anchor: "end" },
  ] as const;
  const orbit = `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r}`;
  return (
    <svg ref={ref} viewBox="0 0 300 150" className={cn("h-full w-full", !active && "paused")} aria-hidden>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(237,237,232,0.14)" />
      {labels.map((l, i) => (
        <text
          key={l.t}
          x={l.x}
          y={l.y}
          textAnchor={l.anchor}
          className={cn("font-mono", !reduce && "loop-label")}
          style={
            reduce
              ? { fontSize: 10, fill: "rgba(237,237,232,0.6)" }
              : { fontSize: 10, animationDelay: `${i - 4}s` }
          }
        >
          {l.t}
        </text>
      ))}
      {!reduce && (
        <circle r={4} fill={SIGNAL}>
          <animateMotion dur="4s" repeatCount="indefinite" path={orbit} />
        </circle>
      )}
      <text x={cx} y={cy + 3} textAnchor="middle" className="font-mono" style={{ fontSize: 9, fill: "rgba(237,237,232,0.5)" }}>
        until done
      </text>
    </svg>
  );
}

/** LLM UX: a streamed, cited answer. */
function StreamViz({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const answer =
    "Three invoices are overdue — two from Northwind (₨ 84k) and one from Acme (₨ 22k). Want me to draft reminders?";
  const words = answer.split(" ");
  const [n, setN] = useState(reduce ? words.length : 0);

  useEffect(() => {
    if (reduce) {
      setN(words.length);
      return;
    }
    if (!active) return;
    const id = window.setInterval(() => {
      setN((c) => (c >= words.length + 25 ? 0 : c + 1));
    }, 90);
    return () => window.clearInterval(id);
  }, [active, reduce, words.length]);

  return (
    <div aria-hidden className="flex h-full flex-col justify-center gap-3 px-5 font-mono text-[11px] leading-relaxed">
      <p className="text-paper-mute">
        <span className="text-signal">›</span> which invoices are overdue?
      </p>
      <p className="min-h-[3.4em] text-paper">
        {words.slice(0, n).join(" ")}
        {n < words.length && <span className="caret" />}
      </p>
      <p
        className="text-[10px] uppercase tracking-[0.14em] text-paper-mute transition-opacity duration-500"
        style={{ opacity: n >= words.length ? 1 : 0 }}
      >
        source · invoices table
      </p>
    </div>
  );
}

const CAPABILITIES = [
  {
    title: "Retrieval-augmented generation",
    body: "Chunking, embeddings and vector search that ground answers in a user's own documents — not the model's guesses.",
    Visual: RetrievalViz,
  },
  {
    title: "MCP tool servers",
    body: "Typed, scoped tools that give LLMs safe access to real systems — databases, APIs and internal dashboards.",
    Visual: HubViz,
  },
  {
    title: "Agentic workflows",
    body: "Plan → act → observe loops that call tools, check their own results and recover from errors before answering.",
    Visual: LoopViz,
  },
  {
    title: "LLM product UX",
    body: "Streaming responses, citations, memory and guardrails — the interface work that makes AI features trustworthy.",
    Visual: StreamViz,
  },
];

function CapabilityCard({
  cap,
  index,
}: {
  cap: (typeof CAPABILITIES)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const { Visual } = cap;
  return (
    <Reveal delay={(index % 2) * 0.1}>
      <div
        ref={ref}
        className="group relative h-full overflow-hidden rounded-[24px] border border-paper/10 bg-ink-2/70 transition-colors duration-500 hover:border-paper/25"
      >
        <div className="h-44 border-b border-paper/10 bg-ink/40 md:h-48">
          <Visual active={inView} />
        </div>
        <div className="p-6 md:p-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-signal">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-3 font-display text-2xl font-medium tracking-[-0.03em]">{cap.title}</h4>
          <p className="mt-3 leading-relaxed text-paper-dim">{cap.body}</p>
        </div>
      </div>
    </Reveal>
  );
}

export function Capabilities() {
  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h3 className="font-display text-3xl font-medium tracking-[-0.04em] md:text-5xl">
          The <span className="font-serif font-normal italic text-signal">AI</span> toolkit
        </h3>
        <p className="max-w-sm text-paper-dim">
          The building blocks behind both systems above — and the ones I reach for next.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {CAPABILITIES.map((cap, i) => (
          <CapabilityCard key={cap.title} cap={cap} index={i} />
        ))}
      </div>
    </div>
  );
}
