"use client";

import {
  AnimatePresence,
  motion,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";
import { Check, FileText } from "lucide-react";

import { EASE_OUT } from "@/lib/motion";
import { StreamText } from "@/components/motion/StreamText";
import { RAG_SAMPLE, RAG_STEPS } from "./ragData";

/** The "live artifact" shown for each pipeline step. */
export function RagArtifact({ step, live = true }: { step: number; live?: boolean }) {
  const reduce = useReducedMotion();
  const animate = live && !reduce;

  switch (RAG_STEPS[step].id) {
    case "upload":
      return (
        <div className="flex items-center gap-4 rounded-xl border border-paper/10 bg-ink-3/70 p-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-signal/10 text-signal">
            <FileText size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-mono text-xs text-paper">{RAG_SAMPLE.file.name}</p>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-paper/10">
              <motion.div
                className="h-full origin-left rounded-full bg-signal"
                initial={animate ? { scaleX: 0 } : false}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.4, ease: EASE_OUT }}
              />
            </div>
          </div>
          <span className="font-mono text-[11px] text-paper-mute">{RAG_SAMPLE.file.size}</span>
        </div>
      );
    case "chunk":
      return (
        <ul className="space-y-1.5 font-mono text-[11px]">
          {RAG_SAMPLE.chunks.map((c, i) => (
            <motion.li
              key={c.label}
              className="flex items-center justify-between rounded-lg border border-paper/10 bg-ink-3/60 px-3 py-2"
              initial={animate ? { opacity: 0, x: -10 } : false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE_OUT }}
            >
              <span className="text-paper">{c.label}</span>
              <span className="text-paper-dim">
                {c.value} <span className="text-paper-mute">/ ref {c.ref}</span>
              </span>
            </motion.li>
          ))}
        </ul>
      );
    case "embed":
      return (
        <div className="rounded-xl border border-paper/10 bg-ink-3/70 p-4 font-mono text-[11px] leading-relaxed">
          <p className="text-paper-mute">embed(&quot;HbA1c 6.1 % — ref &lt; 5.7&quot;)</p>
          <p className="mt-2 break-all text-signal">→ {RAG_SAMPLE.vector}</p>
        </div>
      );
    case "index":
      return (
        <div className="rounded-xl border border-paper/10 bg-ink-3/70 p-4 font-mono text-[11px] leading-relaxed">
          <p className="text-paper-mute">index: patient_8f2c</p>
          <p className="mt-1 text-paper">
            {RAG_SAMPLE.chunks.length} chunks indexed <span className="text-signal">✓</span>
          </p>
          <p className="mt-1 text-paper-mute">scope: this patient only</p>
        </div>
      );
    case "ask":
      return (
        <div className="flex justify-end">
          <motion.p
            className="max-w-[90%] rounded-2xl rounded-br-md bg-paper px-4 py-3 text-sm text-ink"
            initial={animate ? { opacity: 0, y: 10, scale: 0.98 } : false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            {RAG_SAMPLE.question}
          </motion.p>
        </div>
      );
    case "retrieve":
      return (
        <ul className="space-y-2.5 font-mono text-[11px]">
          {RAG_SAMPLE.retrieved.map((r, i) => (
            <li key={r.label}>
              <div className="flex justify-between text-paper">
                <span>{r.label}</span>
                <span className="text-signal">{r.score.toFixed(2)}</span>
              </div>
              <div className="mt-1.5 h-[3px] overflow-hidden rounded-full bg-paper/10">
                <motion.div
                  className="h-full origin-left rounded-full bg-signal"
                  style={{ width: `${r.score * 100}%` }}
                  initial={animate ? { scaleX: 0 } : false}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.9, delay: i * 0.12, ease: EASE_OUT }}
                />
              </div>
            </li>
          ))}
        </ul>
      );
    case "generate":
      return (
        <div className="rounded-2xl rounded-bl-md border border-paper/10 bg-ink-3/70 p-4">
          {live ? (
            <StreamText
              text={RAG_SAMPLE.answer}
              speed={45}
              className="min-h-[7.5rem] text-sm leading-relaxed text-paper"
            />
          ) : (
            <p className="text-sm leading-relaxed text-paper">{RAG_SAMPLE.answer}</p>
          )}
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-paper-mute">
            Sources · <span className="text-signal">HbA1c</span> ·{" "}
            <span className="text-signal">Fasting glucose</span>
          </p>
        </div>
      );
    case "act":
      return (
        <ul className="space-y-2">
          {RAG_SAMPLE.actions.map((a, i) => (
            <motion.li
              key={a}
              className="flex items-center gap-3 rounded-lg border border-paper/10 bg-ink-3/60 px-3 py-2.5 text-sm"
              initial={animate ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: EASE_OUT }}
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-signal text-ink">
                <Check size={12} strokeWidth={3} />
              </span>
              {a}
            </motion.li>
          ))}
        </ul>
      );
    default:
      return null;
  }
}

/** Step title + explanation + artifact, cross-fading between steps. */
export function RagStepPanel({ step }: { step: number }) {
  const s = RAG_STEPS[step];
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-signal">
          {String(step + 1).padStart(2, "0")} — {s.lane}
        </p>
        <h4 className="mt-3 font-display text-2xl font-medium tracking-[-0.03em] xl:text-3xl">
          {s.title}
        </h4>
        <p className="mt-3 max-w-md leading-relaxed text-paper-dim">{s.body}</p>
        <div className="mt-6 min-h-[190px]">
          <RagArtifact step={step} />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
