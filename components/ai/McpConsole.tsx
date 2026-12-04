"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";

import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";
import { StreamText } from "@/components/motion/StreamText";
import { MCP_SCENARIOS, MCP_TOOLS, type McpScenario } from "./mcpData";

type Phase =
  | { kind: "user" }
  | { kind: "think" }
  | { kind: "call"; i: number }
  | { kind: "result"; i: number }
  | { kind: "answer" }
  | { kind: "done" };

function buildTimeline(s: McpScenario) {
  const events: { phase: Phase; at: number }[] = [];
  let t = 0;
  events.push({ phase: { kind: "user" }, at: t });
  t += 650;
  events.push({ phase: { kind: "think" }, at: t });
  t += 750;
  s.calls.forEach((_, i) => {
    events.push({ phase: { kind: "call", i }, at: t });
    t += 950;
    events.push({ phase: { kind: "result", i }, at: t });
    t += 600;
  });
  events.push({ phase: { kind: "answer" }, at: t });
  t += s.answer.split(" ").length * 45 + 700;
  events.push({ phase: { kind: "done" }, at: t });
  return events;
}

const ARCH = [
  { long: "HR dashboard", short: "UI" },
  { long: "LLM agent", short: "Agent" },
  { long: "MCP server", short: "MCP" },
  { long: "Company DB", short: "DB" },
];

/** Which architecture segments carry traffic in each phase (+1 forward, −1 back). */
function activeSegments(phase: Phase | null): Map<number, 1 | -1> {
  const m = new Map<number, 1 | -1>();
  if (!phase) return m;
  if (phase.kind === "think") m.set(0, 1);
  if (phase.kind === "call") {
    m.set(1, 1);
    m.set(2, 1);
  }
  if (phase.kind === "result") {
    m.set(1, -1);
    m.set(2, -1);
  }
  if (phase.kind === "answer") m.set(0, -1);
  return m;
}

function Connector({ dir }: { dir?: 1 | -1 }) {
  return (
    <div className="relative mx-1.5 h-px min-w-[12px] flex-1 overflow-hidden bg-paper/15">
      {dir && (
        <span
          className="absolute inset-0 animate-packet motion-reduce:hidden"
          style={{ animationDirection: dir === -1 ? "reverse" : "normal" }}
        >
          <span
            className={cn(
              "absolute right-0 top-0 h-px w-10 from-transparent to-signal",
              dir === -1 ? "bg-gradient-to-l" : "bg-gradient-to-r"
            )}
          />
        </span>
      )}
    </div>
  );
}

/**
 * A working simulation of the HR assistant: the question travels from the
 * dashboard to the agent, tool calls go out through the MCP server to the
 * database, results come back and the answer streams in.
 */
export function McpConsole() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [runKey, setRunKey] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [phaseIdx, setPhaseIdx] = useState(-1);

  const scenario = MCP_SCENARIOS[scenarioIdx];
  const timeline = useMemo(() => buildTimeline(scenario), [scenario]);

  useEffect(() => {
    if (reduce) {
      setPhaseIdx(timeline.length - 1);
      return;
    }
    if (!inView) return;
    setPhaseIdx(-1);
    const timers = timeline.map((ev, idx) =>
      window.setTimeout(() => setPhaseIdx(idx), ev.at + 350)
    );
    if (autoplay) {
      const end = timeline[timeline.length - 1].at + 350;
      timers.push(
        window.setTimeout(
          () => setScenarioIdx((s) => (s + 1) % MCP_SCENARIOS.length),
          end + 3800
        )
      );
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [timeline, runKey, inView, autoplay, reduce]);

  const phase = phaseIdx >= 0 ? timeline[phaseIdx].phase : null;
  const reached = (pred: (p: Phase) => boolean) =>
    timeline.slice(0, phaseIdx + 1).some((e) => pred(e.phase));

  const showUser = phaseIdx >= 0;
  const answering = reached((p) => p.kind === "answer");
  const done = reached((p) => p.kind === "done");
  const thinking = !!phase && ["think", "call", "result"].includes(phase.kind);
  const callStatus = (i: number) =>
    reached((p) => p.kind === "result" && p.i === i)
      ? "done"
      : reached((p) => p.kind === "call" && p.i === i)
        ? "pending"
        : null;

  const segments = activeSegments(phase);
  const lit = (i: number) => segments.has(i - 1) || segments.has(i);

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-[28px] border border-paper/10 bg-ink-2/80"
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-paper/10 px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
          </span>
          <span className="font-mono text-[11px] text-paper-mute">hr-dashboard / ask</span>
        </div>
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-paper-dim">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          MCP connected
        </span>
      </div>

      {/* Architecture strip */}
      <div className="flex items-center border-b border-paper/10 px-5 py-4" aria-hidden>
        {ARCH.map((node, i) => (
          <Fragment key={node.long}>
            <div
              className={cn(
                "shrink-0 rounded-lg border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors duration-500 md:px-3",
                lit(i)
                  ? "border-signal/60 bg-signal/[0.07] text-signal"
                  : "border-paper/10 text-paper-mute"
              )}
            >
              <span className="hidden md:inline">{node.long}</span>
              <span className="md:hidden">{node.short}</span>
            </div>
            {i < ARCH.length - 1 && <Connector dir={segments.get(i)} />}
          </Fragment>
        ))}
      </div>

      <div className="grid md:grid-cols-2">
        {/* Chat */}
        <div className="flex h-[300px] flex-col gap-3 overflow-hidden p-5">
          <AnimatePresence initial={false} mode="popLayout">
            {showUser && (
              <motion.p
                key={`u-${scenario.id}-${runKey}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="max-w-[88%] self-end rounded-2xl rounded-br-md bg-paper px-4 py-2.5 text-sm text-ink"
              >
                {scenario.prompt}
              </motion.p>
            )}
            {thinking && !answering && (
              <motion.div
                key="thinking"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 font-mono text-[11px] text-paper-mute"
              >
                <span className="flex gap-1">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="h-1 w-1 animate-dot-bounce rounded-full bg-signal"
                      style={{ animationDelay: `${d * 0.15}s` }}
                    />
                  ))}
                </span>
                {phase?.kind === "think" ? "planning…" : "calling tools…"}
              </motion.div>
            )}
            {answering && (
              <motion.div
                key={`a-${scenario.id}-${runKey}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="max-w-[92%] rounded-2xl rounded-bl-md border border-paper/10 bg-ink-3 px-4 py-3"
              >
                <StreamText text={scenario.answer} className="text-sm leading-relaxed text-paper" />
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-mute">
                  via {scenario.calls.map((c) => c.tool).join(" → ")}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Tool trace */}
        <div className="h-[300px] overflow-hidden border-t border-paper/10 bg-ink/50 p-5 font-mono text-[11px] leading-relaxed md:border-l md:border-t-0">
          <p className="text-paper-mute">{"// tool trace"}</p>
          {!reached((p) => p.kind === "call") && (
            <p className="mt-4 text-paper-mute/70">waiting for a tool call…</p>
          )}
          {scenario.calls.map((call, i) => {
            const status = callStatus(i);
            if (!status) return null;
            return (
              <motion.div
                key={`${scenario.id}-${runKey}-${i}`}
                initial={reduce ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="mt-4"
              >
                <p>
                  <span className="text-signal">→</span>{" "}
                  <span className="text-paper-mute">tools/call</span>{" "}
                  <span className="text-paper">{call.tool}</span>
                </p>
                <pre className="mt-1 whitespace-pre-wrap text-paper-dim">
                  {JSON.stringify(call.args, null, 2)}
                </pre>
                <p className="mt-1">
                  {status === "pending" ? (
                    <span className="text-paper-mute">… awaiting result</span>
                  ) : (
                    <span className="text-signal">
                      ← {call.result} · {call.ms}ms ✓
                    </span>
                  )}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Prompts */}
      <div className="border-t border-paper/10 p-4">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-paper-mute">
          Try a question
        </p>
        <div className="flex flex-wrap gap-2">
          {MCP_SCENARIOS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={i === scenarioIdx}
              onClick={() => {
                setAutoplay(false);
                setScenarioIdx(i);
                setRunKey((k) => k + 1);
              }}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-left text-xs transition-colors duration-300",
                i === scenarioIdx
                  ? "border-signal text-signal"
                  : "border-paper/15 text-paper-dim hover:border-paper/40 hover:text-paper"
              )}
            >
              {s.prompt}
            </button>
          ))}
        </div>
        <p className="mt-4 font-mono text-[10px] text-paper-mute">
          tools exposed: {MCP_TOOLS.join(" · ")}
        </p>
      </div>
      <p className="sr-only" aria-live="polite">
        {done ? `${scenario.prompt} — ${scenario.answer}` : ""}
      </p>
    </div>
  );
}
