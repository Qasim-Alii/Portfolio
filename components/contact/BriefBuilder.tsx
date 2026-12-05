"use client";

import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Loader2, Send } from "lucide-react";

import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/hooks";
import { getProject, site } from "@/data/site";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { services, timelines, type ServiceId, type Timeline } from "./briefData";

type Status = "idle" | "sending" | "sent" | "error";

const ease = [0.16, 1, 0.3, 1] as const;

const label = "font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute";
const field =
  "w-full rounded-2xl border border-paper/15 bg-ink-2/60 px-4 py-3.5 text-paper placeholder:text-paper-mute/70 outline-none transition-[border-color,box-shadow] duration-300 focus:border-signal/70 focus:shadow-[0_0_0_4px_rgba(198,244,50,0.08)]";

function Chip({
  active,
  onClick,
  children,
  index,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
  index?: number;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "group relative overflow-hidden rounded-full border px-4 py-2.5 text-[15px] transition-[color,border-color] duration-500 ease-expo",
        active ? "border-signal text-ink" : "border-paper/15 text-paper-dim hover:border-paper/40 hover:text-paper"
      )}
    >
      <motion.span
        aria-hidden
        className="absolute inset-0 bg-signal"
        initial={false}
        animate={{ clipPath: active ? "circle(150% at 50% 50%)" : "circle(0% at 50% 50%)" }}
        transition={{ duration: 0.6, ease }}
      />
      <span className="relative inline-flex items-center gap-2">
        {index !== undefined && (
          <span className={cn("font-mono text-[10px]", active ? "text-ink/60" : "text-paper-mute")}>
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
        {children}
        <motion.span
          initial={false}
          animate={{ width: active ? 14 : 0, opacity: active ? 1 : 0 }}
          transition={{ duration: 0.35, ease }}
          className="inline-flex overflow-hidden"
        >
          <Check size={14} strokeWidth={2.5} />
        </motion.span>
      </span>
    </button>
  );
}

/** Right-hand panel: what the visitor picked, matched with real stack and projects. */
function ExpertisePanel({ picked }: { picked: ServiceId[] }) {
  const selected = services.filter((s) => picked.includes(s.id));
  return (
    <div className="rounded-3xl border border-paper/10 bg-ink-2/40 p-6 md:p-7">
      <p className={label}>Where I&apos;ve done this</p>
      <div className="mt-5 min-h-[9rem]">
        <AnimatePresence mode="popLayout" initial={false}>
          {selected.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-xs text-paper-dim"
            >
              Pick what you need and I&apos;ll show you the stack and projects behind it.
            </motion.p>
          ) : (
            selected.map((s) => (
              <motion.div
                key={s.id}
                layout
                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                transition={{ duration: 0.55, ease }}
                className="border-b border-paper/10 py-4 first:pt-0 last:border-0 last:pb-0"
              >
                <p className="font-display text-lg font-medium tracking-[-0.02em] text-paper">{s.label}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-paper-dim">{s.pitch}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {s.stack.map((t, i) => (
                    <motion.li
                      key={t}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.15 + i * 0.04, duration: 0.4, ease }}
                      className="rounded-full border border-paper/15 px-2.5 py-0.5 font-mono text-[11px] text-paper-dim"
                    >
                      {t}
                    </motion.li>
                  ))}
                </ul>
                {s.proof.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                    {s.proof.map((slug) => {
                      const p = getProject(slug);
                      if (!p) return null;
                      return (
                        <li key={slug}>
                          <TransitionLink
                            href={`/work/${slug}`}
                            className="group inline-flex items-center gap-1 text-sm text-signal"
                          >
                            {p.title}
                            <ArrowUpRight
                              size={14}
                              className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </TransitionLink>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Live preview of the email the visitor is composing. */
function DraftPreview({
  name,
  email,
  picked,
  timeline,
  details,
}: {
  name: string;
  email: string;
  picked: ServiceId[];
  timeline: Timeline | null;
  details: string;
}) {
  const needs = services.filter((s) => picked.includes(s.id)).map((s) => s.label.toLowerCase());
  const needsText =
    needs.length > 1 ? `${needs.slice(0, -1).join(", ")} and ${needs[needs.length - 1]}` : needs[0] ?? "…";

  return (
    <div className="overflow-hidden rounded-3xl border border-paper/10 bg-ink-2/40" aria-hidden>
      <div className="flex items-center gap-1.5 border-b border-paper/10 px-5 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
        <span className="ml-3 font-mono text-[11px] text-paper-mute">draft — to {site.name}</span>
      </div>
      <div className="space-y-3 p-5 font-mono text-[13px] leading-relaxed text-paper-dim">
        <p>
          Hi Qasim, I&apos;m <Slot value={name || "…"} />
          {" — "}I need help with <Slot value={needsText} />.
        </p>
        <p>
          Timeline: <Slot value={timeline ? timeline.toLowerCase() : "…"} />.
        </p>
        {details && <p className="line-clamp-4 whitespace-pre-wrap text-paper/80">{details}</p>}
        <p>
          Reply to <Slot value={email || "…"} />
          <span className="caret" />
        </p>
      </div>
    </div>
  );
}

/** Animated value that re-enters whenever it changes. */
function Slot({ value }: { value: string }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={value}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.25 }}
        className={cn("inline-block", value === "…" ? "text-paper-mute" : "text-signal")}
      >
        {value}
      </motion.span>
    </AnimatePresence>
  );
}

function SentState({
  name,
  email,
  confirmed,
  onReset,
}: {
  name: string;
  email: string;
  confirmed: boolean;
  onReset: () => void;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      key="sent"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease }}
      className="flex min-h-[26rem] flex-col items-start justify-center rounded-3xl border border-signal/30 bg-signal/[0.04] p-8 md:p-12"
      role="status"
    >
      <svg viewBox="0 0 52 52" className="h-16 w-16" aria-hidden>
        <motion.circle
          cx="26"
          cy="26"
          r="24"
          fill="none"
          stroke="#C6F432"
          strokeWidth="2"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, ease }}
        />
        <motion.path
          d="M15 27 l7 7 l15 -16"
          fill="none"
          stroke="#C6F432"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.6, duration: 0.5, ease }}
        />
      </svg>
      <p className="mt-8 font-display text-4xl font-medium tracking-[-0.04em] md:text-5xl">
        Brief received{name ? `, ${name.split(" ")[0]}` : ""}.
      </p>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-paper-dim">
        It&apos;s on its way to my inbox in Karachi. I&apos;ll reply to{" "}
        <span className="text-paper">{email}</span>.
        {confirmed && <> A copy of your brief is waiting in your inbox too.</>}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-paper-mute underline-offset-4 hover:text-paper hover:underline"
      >
        Send another
      </button>
    </motion.div>
  );
}

export function BriefBuilder({ onSent }: { onSent?: () => void }) {
  const [picked, setPicked] = useState<ServiceId[]>([]);
  const [timeline, setTimeline] = useState<Timeline | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const toggle = (id: ServiceId) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const mailto = useMemo(() => {
    const needs = services.filter((s) => picked.includes(s.id)).map((s) => s.label).join(", ");
    const body = [`Needs: ${needs || "—"}`, `Timeline: ${timeline ?? "—"}`, "", details].join("\n");
    return `mailto:${site.email}?subject=${encodeURIComponent(`Project brief — ${name || "new enquiry"}`)}&body=${encodeURIComponent(body)}`;
  }, [picked, timeline, details, name]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ services: picked, timeline, name, email, details, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setConfirmed(Boolean(data.confirmed));
      setStatus("sent");
      onSent?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  const reset = () => {
    setPicked([]);
    setTimeline(null);
    setDetails("");
    setStatus("idle");
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait" initial={false}>
          {status === "sent" ? (
            <SentState key="sent" name={name} email={email} confirmed={confirmed} onReset={reset} />
          ) : (
            <motion.form
              key="form"
              onSubmit={submit}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease }}
              className="space-y-10"
              noValidate
            >
              <fieldset>
                <legend className={label}>01 — What are we building?</legend>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {services.map((s, i) => (
                    <Chip key={s.id} index={i} active={picked.includes(s.id)} onClick={() => toggle(s.id)}>
                      {s.label}
                    </Chip>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className={label}>02 — Timeline</legend>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {timelines.map((t) => (
                    <Chip key={t} active={timeline === t} onClick={() => setTimeline(timeline === t ? null : t)}>
                      {t}
                    </Chip>
                  ))}
                </div>
              </fieldset>

              <fieldset className="space-y-4">
                <legend className={label}>03 — About you</legend>
                <div className="grid gap-4 pt-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="sr-only">Your name</span>
                    <input
                      className={field}
                      placeholder="Your name"
                      autoComplete="name"
                      maxLength={100}
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>
                  <label className="block">
                    <span className="sr-only">Your email</span>
                    <input
                      className={field}
                      type="email"
                      placeholder="you@company.com"
                      autoComplete="email"
                      maxLength={200}
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="sr-only">Project details</span>
                  <textarea
                    className={cn(field, "min-h-[8rem] resize-y")}
                    placeholder="A few lines about the project, the team, or the problem (optional)"
                    maxLength={4000}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                  />
                </label>
                {/* Honeypot — hidden from people and screen readers. */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  className="hidden"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </fieldset>

              {/* "Transmitting" signal while the brief is being sent. */}
              <div aria-hidden className="relative h-px w-full overflow-hidden bg-paper/10">
                <motion.span
                  className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-signal to-transparent"
                  initial={false}
                  animate={
                    status === "sending"
                      ? { x: ["-100%", "300%"], opacity: 1 }
                      : { x: "-100%", opacity: 0 }
                  }
                  transition={
                    status === "sending"
                      ? { duration: 1.1, ease: "easeInOut", repeat: Infinity }
                      : { duration: 0.3 }
                  }
                />
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group relative inline-flex h-14 items-center gap-3 overflow-hidden rounded-full bg-signal px-8 text-[15px] font-medium text-ink transition-transform duration-500 ease-expo active:scale-[0.97] disabled:cursor-wait"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 origin-bottom scale-y-0 bg-paper transition-transform duration-500 ease-expo group-hover:scale-y-100"
                  />
                  <span className="relative">{status === "sending" ? "Sending…" : "Send brief"}</span>
                  <span className="relative">
                    {status === "sending" ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Send
                        size={16}
                        className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-1"
                      />
                    )}
                  </span>
                </button>
                <p aria-live="polite" className="text-sm">
                  {status === "error" && (
                    <span className="text-paper-dim">
                      <span className="text-[#ff8a7a]">{error}</span>{" "}
                      <a href={mailto} className="text-signal underline underline-offset-4">
                        Send it from your email app instead
                      </a>
                      .
                    </span>
                  )}
                </p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      <div className="space-y-5 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
        <ExpertisePanel picked={picked} />
        {status !== "sent" && (
          <DraftPreview name={name} email={email} picked={picked} timeline={timeline} details={details} />
        )}
      </div>
    </div>
  );
}
