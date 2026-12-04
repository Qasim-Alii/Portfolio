"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";
import { site } from "@/data/site";
import { useLenis } from "@/components/providers/SmoothScroll";
import { TransitionLink, usePageTransition } from "@/components/providers/TransitionProvider";
import { LocalTime } from "./LocalTime";
import { RollButton } from "./RollButton";

const LINKS = [
  { id: "ai", label: "AI" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { navigate } = usePageTransition();
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();

  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Hide on scroll down, reveal on scroll up (behaviour kept from the original nav).
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 240 && y > prev);
    if (y < window.innerHeight * 0.5) setActive(null);
  });

  // Active-section indicator.
  useEffect(() => {
    if (!isHome) {
      setActive(null);
      return;
    }
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  // Lock scroll while the mobile menu is open; Esc closes it.
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  useEffect(() => setOpen(false), [pathname]);

  const go = (id: string) => {
    // Unlock before scrolling: Lenis start() cancels any scroll already in flight.
    lenis?.start();
    document.documentElement.style.overflow = "";
    setOpen(false);
    navigate(isHome ? `#${id}` : `/#${id}`, { label: id });
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[80]"
        initial={reduce ? false : { y: "-100%" }}
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.6, ease: EASE_OUT, delay: 0 }}
      >
        <div
          className={cn(
            "border-b transition-[background-color,border-color] duration-500",
            scrolled && !open
              ? "border-paper/[0.06] bg-ink/80 backdrop-blur-md"
              : "border-transparent bg-transparent"
          )}
        >
          <nav
            aria-label="Primary"
            className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-[72px] md:px-10"
          >
            <TransitionLink
              href="/"
              label="home"
              className="group flex items-center gap-3"
              aria-label="Qasim Ali — home"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full border border-paper/20 font-mono text-[11px] font-medium tracking-tight transition-colors duration-500 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
                QA
              </span>
              <span className="hidden text-sm font-medium tracking-tight sm:block">
                Qasim Ali
                <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper-mute">
                  / Engineer
                </span>
              </span>
            </TransitionLink>

            <ul className="hidden items-center gap-1 rounded-full border border-paper/10 bg-ink-2/70 p-1 lg:flex">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={isHome ? `#${link.id}` : `/#${link.id}`}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey) return;
                      e.preventDefault();
                      go(link.id);
                    }}
                    aria-current={active === link.id ? "true" : undefined}
                    className={cn(
                      "relative block rounded-full px-4 py-2 text-[13px] transition-colors duration-300",
                      active === link.id ? "text-ink" : "text-paper-dim hover:text-paper"
                    )}
                  >
                    {active === link.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-signal"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="hidden items-center gap-5 lg:flex">
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-mute">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
                </span>
                <LocalTime />
              </span>
              <RollButton
                href={site.resume}
                size="sm"
                variant="ghost"
                icon={<ArrowUpRight size={14} />}
              >
                Résumé
              </RollButton>
            </div>

            <button
              ref={menuButton}
              type="button"
              className="relative grid h-10 w-10 place-items-center rounded-full border border-paper/15 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span
                className={cn(
                  "absolute h-px w-4 bg-paper transition-transform duration-500 ease-expo",
                  open ? "rotate-45" : "-translate-y-[3px]"
                )}
              />
              <span
                className={cn(
                  "absolute h-px w-4 bg-paper transition-transform duration-500 ease-expo",
                  open ? "-rotate-45" : "translate-y-[3px]"
                )}
              />
            </button>
          </nav>
          <motion.div
            aria-hidden
            className="h-px origin-left bg-signal/80"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[75] flex flex-col bg-ink px-5 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE_IN_OUT }}
          >
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {LINKS.map((link, i) => (
                  <li key={link.id} className="overflow-hidden">
                    <motion.a
                      href={`/#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(link.id);
                      }}
                      className="flex items-baseline gap-4 py-1 font-display text-[13vw] font-medium leading-none tracking-[-0.04em] sm:text-7xl"
                      initial={{ y: "105%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "105%" }}
                      transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.15 + i * 0.05 }}
                    >
                      <span className="font-mono text-xs text-signal">0{i + 1}</span>
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="mt-auto space-y-4 border-t border-paper/10 pt-6 font-mono text-xs uppercase tracking-[0.18em] text-paper-dim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.45 }}
            >
              <a href={`mailto:${site.email}`} className="block normal-case tracking-normal text-paper">
                {site.email}
              </a>
              <div className="flex flex-wrap gap-5">
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label} ↗
                  </a>
                ))}
                <a href={site.resume} target="_blank" rel="noopener noreferrer">
                  Résumé ↗
                </a>
              </div>
              <p>
                Karachi — <LocalTime />
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
