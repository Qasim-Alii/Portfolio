"use client";

import {
  motion,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";

import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";

const SIGNAL = "#C6F432";
const PAPER = "#EDEDE8";
const NW = 124;
const NH = 48;

type NodeKey =
  | "report" | "chunk" | "embed" | "store"
  | "question" | "retrieve" | "llm"
  | "answer" | "memory" | "actions";

const NODES: Record<NodeKey, { x: number; y: number; label: string; sub: string; step: number }> = {
  report: { x: 80, y: 74, label: "Lab report", sub: "pdf · photo", step: 0 },
  chunk: { x: 240, y: 74, label: "Parse + chunk", sub: "ocr · sections", step: 1 },
  embed: { x: 400, y: 74, label: "Embed", sub: "text → vectors", step: 2 },
  store: { x: 560, y: 74, label: "Vector store", sub: "per-patient", step: 3 },
  question: { x: 80, y: 238, label: "Question", sub: "plain language", step: 4 },
  retrieve: { x: 400, y: 238, label: "Retrieve", sub: "top-k context", step: 5 },
  llm: { x: 560, y: 238, label: "LLM", sub: "grounded answer", step: 6 },
  answer: { x: 400, y: 402, label: "Answer", sub: "explained simply", step: 6 },
  memory: { x: 240, y: 402, label: "Memory", sub: "context saved", step: 7 },
  actions: { x: 80, y: 402, label: "Actions", sub: "book · remind", step: 7 },
};

type Edge = { from: NodeKey; to: NodeKey; step: number; label?: string };

const EDGES: Edge[] = [
  { from: "report", to: "chunk", step: 1 },
  { from: "chunk", to: "embed", step: 2 },
  { from: "embed", to: "store", step: 3 },
  { from: "question", to: "retrieve", step: 5, label: "embed query" },
  { from: "store", to: "retrieve", step: 5 },
  { from: "retrieve", to: "llm", step: 6 },
  { from: "llm", to: "answer", step: 6 },
  { from: "answer", to: "memory", step: 7 },
  { from: "memory", to: "actions", step: 7 },
];

const LANES = [
  { y: 26, label: "A · Ingest" },
  { y: 190, label: "B · Query" },
  { y: 354, label: "C · Respond" },
];

function edgePath({ from, to }: Edge) {
  const a = NODES[from];
  const b = NODES[to];
  if (a.y === b.y) {
    const dir = b.x > a.x ? 1 : -1;
    return `M ${a.x + (dir * NW) / 2} ${a.y} L ${b.x - (dir * NW) / 2} ${b.y}`;
  }
  const y1 = a.y + NH / 2;
  const y2 = b.y - NH / 2;
  const my = (y1 + y2) / 2;
  return `M ${a.x} ${y1} C ${a.x} ${my} ${b.x} ${my} ${b.x} ${y2}`;
}

const CHUNK_BARS = [96, 74, 88, 60];

/**
 * The RAG pipeline as a living diagram. `step` (0–7) drives which nodes are
 * done / active, which edges are drawn, and where data packets flow.
 */
export function RagDiagram({ step, className }: { step: number; className?: string }) {
  const reduce = useReducedMotion();
  const ease = { duration: reduce ? 0 : 0.6, ease: EASE_OUT };

  return (
    <svg
      viewBox="0 0 640 452"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label="RAG pipeline: a lab report is parsed, chunked, embedded and indexed per patient. A patient's question retrieves the most relevant chunks, the LLM writes a grounded answer, the context is saved and follow-up actions are triggered."
    >
      {/* Lanes */}
      {LANES.map((lane, i) => (
        <g key={lane.label}>
          <text
            x={18}
            y={lane.y}
            className="font-mono uppercase"
            style={{ fontSize: 9.5, letterSpacing: "0.16em", fill: "rgba(237,237,232,0.38)" }}
          >
            {lane.label}
          </text>
          {i > 0 && (
            <line
              x1={18}
              x2={622}
              y1={lane.y - 22}
              y2={lane.y - 22}
              stroke="rgba(237,237,232,0.06)"
              strokeDasharray="2 6"
            />
          )}
        </g>
      ))}

      {/* Edges */}
      {EDGES.map((edge) => {
        const d = edgePath(edge);
        const drawn = step >= edge.step;
        const live = step === edge.step;
        const a = NODES[edge.from];
        const b = NODES[edge.to];
        return (
          <g key={`${edge.from}-${edge.to}`}>
            <path d={d} fill="none" stroke="rgba(237,237,232,0.08)" strokeDasharray="2 4" />
            <motion.path
              d={d}
              fill="none"
              strokeWidth={1.25}
              initial={false}
              animate={{
                pathLength: drawn ? 1 : 0,
                opacity: drawn ? 1 : 0,
                stroke: live ? SIGNAL : "rgba(237,237,232,0.32)",
              }}
              transition={{ duration: reduce ? 0 : 0.9, ease: EASE_OUT }}
            />
            {live &&
              !reduce &&
              [0, 0.7].map((offset) => (
                <circle key={offset} r={3} fill={SIGNAL}>
                  <animateMotion
                    dur="1.4s"
                    begin={`-${offset}s`}
                    repeatCount="indefinite"
                    path={d}
                  />
                </circle>
              ))}
            {edge.label && (
              <text
                x={(a.x + b.x) / 2 - 20}
                y={a.y - 8}
                textAnchor="middle"
                className="font-mono"
                style={{
                  fontSize: 9,
                  fill: drawn ? "rgba(198,244,50,0.8)" : "rgba(237,237,232,0.3)",
                  transition: "fill .6s",
                }}
              >
                {edge.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Chunk bars under "Parse + chunk" — two light up again at retrieval */}
      {CHUNK_BARS.map((width, i) => {
        const shown = step >= 1;
        const retrieved = step >= 5 && i < 2;
        return (
          <rect
            key={i}
            x={NODES.chunk.x - NW / 2}
            y={110 + i * 9}
            width={width}
            height={5}
            rx={2.5}
            style={{
              fill: retrieved ? SIGNAL : "rgba(237,237,232,0.22)",
              opacity: shown ? 1 : 0,
              transform: shown ? "translateY(0)" : "translateY(-6px)",
              transition: `all .6s cubic-bezier(.16,1,.3,1) ${shown ? i * 0.08 : 0}s`,
            }}
          />
        );
      })}

      {/* Vector grid under "Embed" */}
      {Array.from({ length: 24 }, (_, i) => {
        const col = i % 8;
        const row = Math.floor(i / 8);
        const shown = step >= 2;
        return (
          <rect
            key={i}
            x={NODES.embed.x - 36 + col * 9}
            y={110 + row * 9}
            width={5}
            height={5}
            style={{
              fill: (row * 7 + col * 3) % 5 === 0 ? SIGNAL : PAPER,
              opacity: shown ? 0.12 + ((row * 7 + col * 3) % 5) * 0.1 : 0,
              transition: `opacity .5s ease ${shown ? (col + row) * 0.03 : 0}s`,
            }}
          />
        );
      })}

      {/* Index status under "Vector store" */}
      <text
        x={NODES.store.x + 10}
        y={118}
        textAnchor="start"
        className="font-mono"
        style={{
          fontSize: 9.5,
          fill: "rgba(198,244,50,0.85)",
          opacity: step >= 3 ? 1 : 0,
          transition: "opacity .6s",
        }}
      >
        indexed ✓
      </text>

      {/* Nodes */}
      {(Object.keys(NODES) as NodeKey[]).map((key) => {
        const n = NODES[key];
        const state = step === n.step ? "active" : step > n.step ? "done" : "idle";
        return (
          <g key={key} transform={`translate(${n.x - NW / 2} ${n.y - NH / 2})`}>
            {state === "active" && !reduce && (
              <rect
                className="rag-pulse"
                x={-4}
                y={-4}
                width={NW + 8}
                height={NH + 8}
                rx={13}
                fill="none"
                stroke={SIGNAL}
                strokeWidth={1}
              />
            )}
            <rect
              width={NW}
              height={NH}
              rx={10}
              strokeWidth={1}
              style={{
                fill: state === "active" ? "rgba(198,244,50,0.08)" : state === "done" ? "#151517" : "#0E0E10",
                stroke:
                  state === "active"
                    ? SIGNAL
                    : state === "done"
                      ? "rgba(237,237,232,0.28)"
                      : "rgba(237,237,232,0.1)",
                transition: `fill ${ease.duration}s, stroke ${ease.duration}s`,
              }}
            />
            <circle
              cx={14}
              cy={NH / 2}
              r={3}
              style={{
                fill: state === "idle" ? "rgba(237,237,232,0.2)" : SIGNAL,
                transition: `fill ${ease.duration}s`,
              }}
            />
            <text
              x={26}
              y={21}
              className="font-sans"
              style={{
                fontSize: 13,
                fontWeight: 500,
                fill: state === "idle" ? "rgba(237,237,232,0.42)" : PAPER,
                transition: `fill ${ease.duration}s`,
              }}
            >
              {n.label}
            </text>
            <text
              x={26}
              y={36}
              className="font-mono"
              style={{ fontSize: 9.5, fill: "rgba(237,237,232,0.4)" }}
            >
              {n.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
