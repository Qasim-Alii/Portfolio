"use client";

import { Fragment, useMemo, useRef } from "react";
import {
  motion,
  useInView,
  type Variants,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";

import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";

type Tag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

type Props = {
  /** Wrap words in *asterisks* to set them in the accent serif italic. */
  text: string;
  as?: Tag;
  className?: string;
  emClassName?: string;
  by?: "word" | "char";
  delay?: number;
  stagger?: number;
  /** "view" animates on scroll into view, "mount" plays immediately. */
  trigger?: "view" | "mount";
};

const item: Variants = {
  hidden: { y: "112%", rotate: 3 },
  show: { y: "0%", rotate: 0, transition: { duration: 1, ease: EASE_OUT } },
};

/**
 * Masked line-rise reveal. Screen readers get the plain sentence once; the
 * animated spans are aria-hidden. Only transforms are animated (no layout shift).
 */
export function SplitReveal({
  text,
  as = "p",
  className,
  emClassName = "font-serif italic font-normal tracking-normal text-signal pr-[0.06em]",
  by = "word",
  delay = 0,
  stagger,
  trigger = "view",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();

  const words = useMemo(() => {
    let emphasis = false;
    return text.split(" ").map((raw) => {
      const opens = raw.startsWith("*");
      if (opens) emphasis = true;
      const em = emphasis;
      if (/\*[.,!?:;'’]*$/.test(raw)) emphasis = false;
      return { word: raw.replace(/\*/g, ""), em };
    });
  }, [text]);

  const plain = words.map((w) => w.word).join(" ");
  const show = trigger === "mount" || inView;
  const Comp = as as React.ElementType;

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: stagger ?? (by === "char" ? 0.035 : 0.055),
        delayChildren: delay,
      },
    },
  };

  return (
    <Comp ref={ref} className={className}>
      <span className="sr-only">{plain}</span>
      <motion.span
        aria-hidden
        className="inline"
        variants={container}
        initial={reduce ? false : "hidden"}
        animate={show || reduce ? "show" : "hidden"}
      >
        {words.map((w, i) => (
          <Fragment key={i}>
            <span
              className={cn(
                "-my-[0.14em] inline-block overflow-hidden py-[0.14em] align-top",
                w.em && emClassName
              )}
            >
              {by === "char" ? (
                Array.from(w.word).map((ch, j) => (
                  <motion.span key={j} className="inline-block" variants={item}>
                    {ch}
                  </motion.span>
                ))
              ) : (
                <motion.span className="inline-block" variants={item}>
                  {w.word}
                </motion.span>
              )}
            </span>
            {i < words.length - 1 && " "}
          </Fragment>
        ))}
      </motion.span>
    </Comp>
  );
}
